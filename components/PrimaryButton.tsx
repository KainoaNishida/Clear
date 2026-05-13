import Link from "next/link";

type PrimaryButtonProps = {
  children: React.ReactNode;
  href: string;
};

export function PrimaryButton({ children, href }: PrimaryButtonProps) {
  return (
    <Link
      className="inline-flex min-h-11 items-center justify-center rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
      href={href}
    >
      {children}
    </Link>
  );
}
