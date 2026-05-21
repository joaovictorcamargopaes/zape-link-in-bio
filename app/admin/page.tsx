import Image from "next/image";
import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { storage } from "@/lib/storage";
import { deleteProduct, moveProduct } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const products = await storage.list();

  return (
    <AdminShell
      title="Produtos"
      subtitle={`${products.length} ${products.length === 1 ? "card" : "cards"} na link in bio`}
      action={
        <Link
          href="/admin/new"
          className="inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-4 py-2 text-[13px] font-bold text-black transition-all hover:bg-[var(--color-primary-hover)] hover:shadow-[var(--shadow-glow)]"
        >
          + Novo produto
        </Link>
      }
    >
      {products.length === 0 ? (
        <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] bg-[var(--color-surface)]/40 p-10 text-center">
          <p className="text-[14px] text-[var(--color-text-muted)]">
            Nenhum produto ainda. Crie o primeiro card.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {products.map((product, idx) => (
            <li
              key={product.id}
              className="group flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-primary)]/30 sm:flex-row sm:items-center"
            >
              <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-black">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${product.accent}`}
                  >
                    <span className="text-3xl font-black text-[var(--color-primary)]/55">
                      {product.glyph}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                    0{idx + 1}
                  </span>
                  <h2 className="text-[16px] font-bold text-white">
                    {product.title}
                  </h2>
                  {product.badge && (
                    <span className="rounded-full bg-[var(--color-primary)]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--color-primary)]">
                      {product.badge}
                    </span>
                  )}
                </div>
                <p className="line-clamp-2 text-[13px] text-[var(--color-text-muted)]">
                  {product.description}
                </p>
                <p className="truncate font-mono text-[11px] text-[var(--color-text-muted)]/80">
                  → {product.href}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <form action={moveProduct}>
                  <input type="hidden" name="id" value={product.id} />
                  <input type="hidden" name="direction" value="up" />
                  <IconButton title="Mover pra cima" disabled={idx === 0}>
                    ↑
                  </IconButton>
                </form>
                <form action={moveProduct}>
                  <input type="hidden" name="id" value={product.id} />
                  <input type="hidden" name="direction" value="down" />
                  <IconButton
                    title="Mover pra baixo"
                    disabled={idx === products.length - 1}
                  >
                    ↓
                  </IconButton>
                </form>

                <Link
                  href={`/admin/edit/${product.id}`}
                  className="inline-flex h-9 items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 text-[12px] font-semibold text-white transition-colors hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)]"
                >
                  Editar
                </Link>

                <form action={deleteProduct}>
                  <input type="hidden" name="id" value={product.id} />
                  <button
                    type="submit"
                    className="inline-flex h-9 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 text-[12px] font-semibold text-[var(--color-text-muted)] transition-colors hover:border-[#FF4444]/50 hover:text-[#FF4444]"
                  >
                    Excluir
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}

function IconButton({
  children,
  title,
  disabled,
}: {
  children: React.ReactNode;
  title: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      title={title}
      disabled={disabled}
      className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] text-[14px] text-white transition-colors hover:border-[var(--color-primary)]/50 hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  );
}
