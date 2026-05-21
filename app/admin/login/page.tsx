import Link from "next/link";
import { Logo } from "@/components/Logo";
import { loginAction } from "./actions";

type Props = {
  searchParams: Promise<{ error?: string; from?: string }>;
};

export default async function LoginPage({ searchParams }: Props) {
  const { error, from } = await searchParams;

  return (
    <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-[420px] flex-col items-center justify-center gap-8 px-5 py-16">
      <div className="flex flex-col items-center gap-4">
        <Logo />
        <p className="text-[12px] uppercase tracking-[0.32em] text-[var(--color-primary)]">
          Painel Admin
        </p>
      </div>

      <form
        action={loginAction}
        className="flex w-full flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
      >
        <input type="hidden" name="from" value={from ?? "/admin"} />

        <label className="flex flex-col gap-2">
          <span className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            Senha
          </span>
          <input
            type="password"
            name="password"
            required
            autoFocus
            autoComplete="current-password"
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-black/40 px-4 py-3 text-[15px] text-white outline-none transition-colors duration-200 focus:border-[var(--color-primary)]"
          />
        </label>

        {error && (
          <p className="rounded-[var(--radius-md)] border-l-2 border-[#FF4444] bg-[#FF4444]/10 px-3 py-2 text-[13px] text-[#FF4444]">
            Senha incorreta. Tenta de novo.
          </p>
        )}

        <button
          type="submit"
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 py-3 text-[15px] font-bold text-black transition-all duration-300 ease-out hover:bg-[var(--color-primary-hover)] hover:shadow-[var(--shadow-glow)]"
        >
          Entrar
        </button>
      </form>

      <Link
        href="/"
        className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
      >
        ← Ver site público
      </Link>
    </main>
  );
}
