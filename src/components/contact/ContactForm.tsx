"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { buildWaUrl } from "@/lib/whatsapp";

type Values = {
  nama: string;
  kontak: string;
  topik: string;
  pesan: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const topikOptions = [
  "Pertanyaan menu",
  "Pesanan / bungkus",
  "Kritik & saran",
  "Lainnya",
];

const initialValues: Values = {
  nama: "",
  kontak: "",
  topik: topikOptions[0],
  pesan: "",
};

const inputClass =
  "w-full rounded-xl border-2 border-neutral-200 bg-white px-4 py-3 text-base text-foreground transition placeholder:text-neutral-400 focus:border-brand-orange focus:outline-none aria-[invalid=true]:border-red-500";

export default function ContactForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const update =
    (key: keyof Values) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      setValues((v) => ({ ...v, [key]: value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      setWaUrl(null);
    };

  function validate(): Errors {
    const next: Errors = {};
    if (!values.nama.trim()) next.nama = "Nama wajib diisi.";
    if (!values.pesan.trim()) next.pesan = "Pesan wajib diisi.";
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
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const lines = [
      "Halo Lentera Rasa, saya ingin bertanya.",
      "",
      `Nama: ${values.nama.trim()}`,
      `Topik: ${values.topik}`,
    ];
    if (values.kontak.trim()) {
      lines.push(`No. WhatsApp / Email: ${values.kontak.trim()}`);
    }
    lines.push(`Pesan: ${values.pesan.trim()}`);

    const url = buildWaUrl(lines.join("\n"));
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 rounded-2xl bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.08)] sm:p-8"
    >
      <div>
        <label
          htmlFor="contact-nama"
          className="mb-1.5 block text-sm font-semibold text-chocolate"
        >
          Nama <span className="text-red-600">*</span>
        </label>
        <input
          id="contact-nama"
          type="text"
          autoComplete="name"
          placeholder="Nama kamu"
          value={values.nama}
          onChange={update("nama")}
          aria-invalid={!!errors.nama}
          aria-describedby={errors.nama ? "contact-nama-msg" : undefined}
          className={inputClass}
        />
        {errors.nama ? (
          <p
            id="contact-nama-msg"
            role="alert"
            className="mt-1.5 text-sm font-medium text-red-600"
          >
            {errors.nama}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-kontak"
          className="mb-1.5 block text-sm font-semibold text-chocolate"
        >
          No. WhatsApp atau Email (opsional)
        </label>
        <input
          id="contact-kontak"
          type="text"
          placeholder="0812 3456 7890"
          value={values.kontak}
          onChange={update("kontak")}
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor="contact-topik"
          className="mb-1.5 block text-sm font-semibold text-chocolate"
        >
          Topik
        </label>
        <select
          id="contact-topik"
          value={values.topik}
          onChange={update("topik")}
          className={inputClass}
        >
          {topikOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-pesan"
          className="mb-1.5 block text-sm font-semibold text-chocolate"
        >
          Pesan <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-pesan"
          rows={4}
          placeholder="Tulis pertanyaan atau saranmu di sini..."
          value={values.pesan}
          onChange={update("pesan")}
          aria-invalid={!!errors.pesan}
          aria-describedby={errors.pesan ? "contact-pesan-msg" : undefined}
          className={inputClass}
        />
        {errors.pesan ? (
          <p
            id="contact-pesan-msg"
            role="alert"
            className="mt-1.5 text-sm font-medium text-red-600"
          >
            {errors.pesan}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-orange px-8 text-base font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange sm:w-auto"
      >
        Kirim lewat WhatsApp
      </button>

      <p className="text-sm text-neutral-500" aria-live="polite">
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
