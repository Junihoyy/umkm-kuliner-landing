import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "dark";
  className?: string;
};

const variants = {
  primary:
    "bg-brand-orange text-white shadow-[0_12px_30px_rgba(255,96,0,0.24)] hover:bg-primary",
  dark: "bg-chocolate text-white hover:bg-neutral-dark",
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 font-accent text-sm font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
