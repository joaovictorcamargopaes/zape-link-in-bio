import Link from "next/link";
import { logoutAction } from "@/app/admin/login/actions";

type Props = {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
};

export function AdminShell({ title, subtitle, action, children }: Props) {
  return (
    <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1080px] flex-col gap-8 px-5 py-8 sm:px-8 sm:py-12">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <Link
            href="/admin"
            className="text-[12px] uppercase tracking-[0.32em] text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-hover)]"
          >
            Zape · Admin
          </Link>
          <h1 className="text-[28px] sm:text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[14px] text-[var(--color-text-muted)]">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {action}
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)]"
          >
            Ver site ↗
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded-[var(--radius-md)] border border-[var(--color-border)] px-4 py-2 text-[13px] font-semibold text-[var(--color-text-muted)] transition-colors hover:border-[#FF4444]/50 hover:text-[#FF4444]"
            >
              Sair
            </button>
          </form>
        </div>
      </header>

      <main className="flex flex-col gap-6">{children}</main>
    </div>
  );
}
