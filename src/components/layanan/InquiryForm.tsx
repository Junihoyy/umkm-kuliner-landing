"use client";

import {
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { useSearchParams } from "next/navigation";
import { layanan } from "@/lib/data";
import {
  MIN_PORSI,
  buildWaUrl,
  formatPenyajian,
  getLeadDays,
} from "@/lib/catering";

type Values = {
  nama: string;
  whatsapp: string;
  acara: string;
  tanggal: string;
  porsi: string;
  format: string;
  lokasi: string;
  catatan: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const acaraOptions = [...layanan.map((item) => item.title), "Lainnya"];

const initialValues: Values = {
  nama: "",
  whatsapp: "",
  acara: acaraOptions[0],
  tanggal: "",
  porsi: "",
  format: "box",
  lokasi: "",
  catatan: "",
};

const longDate = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
function addDays(date: Date, days: number) {
  const next = startOfDay(date);
  next.setDate(next.getDate() + days);
  return next;
}
function toInputDate(date: Date) {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}
function parseInputDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// Tanggal hari ini sebagai "external store": di server null, di klien tanggal sebenarnya.
// Cara ini menghindari mismatch hidrasi tanpa setState di dalam effect.
const subscribeNoop = () => () => {};
const getTodayMs = () => startOfDay(new Date()).getTime();
const getServerToday = (): number | null => null;

const inputClass =
  "w-full rounded-xl border-2 border-neutral-200 bg-white px-4 py-3 text-base text-foreground transition placeholder:text-neutral-400 focus:border-brand-orange focus:outline-none aria-[invalid=true]:border-red-500";

function Field({
  id,
  label,
  error,
  hint,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-chocolate">
        {label}
        {required ? <span className="text-red-600"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-msg`} role="alert" className="mt-1.5 text-sm font-medium text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-msg`} className="mt-1.5 text-sm text-neutral-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export default function InquiryForm() {
  const params = useSearchParams();
  const paramAcara = params.get("acara");
  const validParam =
    paramAcara && acaraOptions.includes(paramAcara) ? paramAcara : null;

  const [values, setValues] = useState<Values>(() => ({
    ...initialValues,
    acara: validParam ?? initialValues.acara,
  }));
  const [errors, setErrors] = useState<Errors>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const todayMs = useSyncExternalStore<number | null>(
    subscribeNoop,
    getTodayMs,
    getServerToday,
  );
  const today = todayMs === null ? null : new Date(todayMs);

  // Tombol "Minta penawaran ..." di daftar layanan memilih jenis acara lewat ?acara=.
  // Disesuaikan saat render (bukan di effect) ketika parameter URL berubah.
  const [prevParam, setPrevParam] = useState(validParam);
  if (validParam !== prevParam) {
    setPrevParam(validParam);
    if (validParam) setValues((v) => ({ ...v, acara: validParam }));
  }

  const porsiNum = Number(values.porsi);
  const porsiValid = Number.isInteger(porsiNum) && porsiNum >= MIN_PORSI;
  const leadDays = porsiValid ? getLeadDays(porsiNum) : null;
  const earliest = today && leadDays ? addDays(today, leadDays) : null;
  const minDate = earliest ?? (today ? addDays(today, 1) : null);

  const update =
    (key: keyof Values) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      setValues((v) => ({ ...v, [key]: value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      setWaUrl(null);
    };

  function validate(): Errors {
    const next: Errors = {};
    if (!values.nama.trim()) next.nama = "Nama wajib diisi.";

    const phone = values.whatsapp.replace(/[\s-]/g, "");
    if (!/^(\+62|62|0)8\d{7,12}$/.test(phone)) {
      next.whatsapp = "Masukkan nomor WhatsApp yang valid, contoh 0812 3456 7890.";
    }

    if (!porsiValid) {
      next.porsi = `Minimal pesanan ${MIN_PORSI} porsi.`;
    } else {
      const fmt = formatPenyajian.find((f) => f.value === values.format);
      if (fmt && porsiNum < fmt.minPorsi) {
        next.porsi = `${fmt.label} minimal ${fmt.minPorsi} porsi, atau pilih format lain.`;
      }
    }

    if (!values.tanggal) {
      next.tanggal = "Pilih tanggal acara.";
    } else if (minDate && parseInputDate(values.tanggal) < minDate) {
      next.tanggal =
        porsiValid && earliest
          ? `Untuk ${porsiNum} porsi, pesan paling lambat H-${leadDays}. Tanggal terdekat: ${longDate.format(earliest)}.`
          : "Pilih tanggal setelah hari ini.";
    }

    if (!values.lokasi.trim()) next.lokasi = "Isi area atau alamat acara.";
    return next;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate();
    setErrors(found);

    const firstInvalid = (Object.keys(values) as (keyof Values)[]).find(
      (key) => found[key],
    );
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return;
    }

    const fmt = formatPenyajian.find((f) => f.value === values.format);
    const lines = [
      "Halo Lentera Rasa, saya mau minta penawaran.",
      "",
      `Nama: ${values.nama.trim()}`,
      `Jenis acara: ${values.acara}`,
      `Tanggal: ${longDate.format(parseInputDate(values.tanggal))}`,
      `Jumlah porsi: ${porsiNum}`,
      `Penyajian: ${fmt?.label ?? values.format}`,
      `Lokasi acara: ${values.lokasi.trim()}`,
    ];
    if (values.catatan.trim()) lines.push(`Catatan: ${values.catatan.trim()}`);

    const url = buildWaUrl(lines.join("\n"));
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const describe = (key: keyof Values) =>
    errors[key] || key === "tanggal" || key === "porsi" ? `field-${key}-msg` : undefined;

  const tanggalHint =
    porsiValid && earliest
      ? `Untuk ${porsiNum} porsi, pesan paling lambat H-${leadDays}. Tanggal terdekat: ${longDate.format(earliest)}.`
      : "Pilih jumlah porsi dulu untuk melihat tanggal terdekat.";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.1)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="field-nama" label="Nama" error={errors.nama} required>
          <input
            id="field-nama"
            type="text"
            autoComplete="name"
            value={values.nama}
            onChange={update("nama")}
            aria-invalid={!!errors.nama}
            aria-describedby={describe("nama")}
            className={inputClass}
          />
        </Field>

        <Field id="field-whatsapp" label="Nomor WhatsApp" error={errors.whatsapp} required>
          <input
            id="field-whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0812 3456 7890"
            value={values.whatsapp}
            onChange={update("whatsapp")}
            aria-invalid={!!errors.whatsapp}
            aria-describedby={describe("whatsapp")}
            className={inputClass}
          />
        </Field>

        <Field id="field-acara" label="Jenis acara">
          <select
            id="field-acara"
            value={values.acara}
            onChange={update("acara")}
            className={inputClass}
          >
            {acaraOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field id="field-format" label="Cara penyajian">
          <select
            id="field-format"
            value={values.format}
            onChange={update("format")}
            className={inputClass}
          >
            {formatPenyajian.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label} (min. {f.minPorsi} porsi)
              </option>
            ))}
          </select>
        </Field>

        <Field id="field-porsi" label="Jumlah porsi" error={errors.porsi} required>
          <input
            id="field-porsi"
            type="number"
            inputMode="numeric"
            min={MIN_PORSI}
            step={1}
            placeholder={`Minimal ${MIN_PORSI}`}
            value={values.porsi}
            onChange={update("porsi")}
            aria-invalid={!!errors.porsi}
            aria-describedby={describe("porsi")}
            className={inputClass}
          />
        </Field>

        <Field
          id="field-tanggal"
          label="Tanggal acara"
          error={errors.tanggal}
          hint={tanggalHint}
          required
        >
          <input
            id="field-tanggal"
            type="date"
            min={minDate ? toInputDate(minDate) : undefined}
            value={values.tanggal}
            onChange={update("tanggal")}
            aria-invalid={!!errors.tanggal}
            aria-describedby="field-tanggal-msg"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="mt-5 grid gap-5">
        <Field id="field-lokasi" label="Area atau alamat acara" error={errors.lokasi} required>
          <input
            id="field-lokasi"
            type="text"
            placeholder="Contoh: Kantor di Jl. Asia Afrika, Bandung"
            value={values.lokasi}
            onChange={update("lokasi")}
            aria-invalid={!!errors.lokasi}
            aria-describedby={describe("lokasi")}
            className={inputClass}
          />
        </Field>

        <Field id="field-catatan" label="Catatan (opsional)">
          <textarea
            id="field-catatan"
            rows={3}
            placeholder="Contoh: sambal dipisah, tambah topping bakso, jam makan 12.00"
            value={values.catatan}
            onChange={update("catatan")}
            className={inputClass}
          />
        </Field>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-brand-orange px-8 text-base font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange sm:w-auto"
      >
        Kirim lewat WhatsApp
      </button>

      <p className="mt-4 text-sm text-neutral-500" aria-live="polite">
        {waUrl ? (
          <>
            WhatsApp seharusnya terbuka di tab baru.{" "}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-chocolate underline underline-offset-4"
            >
              Belum terbuka? Klik di sini.
            </a>
          </>
        ) : (
          "Formulir ini membuka WhatsApp dengan pesan yang sudah terisi. Kami membalas pada jam buka."
        )}
      </p>
    </form>
  );
}
