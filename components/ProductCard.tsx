import Image from "next/image";
import type { Product } from "@/lib/types";

type Props = {
  product: Product;
  index: number;
};

export function ProductCard({ product, index }: Props) {
  const isExternal = product.href.startsWith("http");

  return (
    <article
      className="group relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[var(--color-primary)]/40 hover:shadow-[var(--shadow-glow)] fade-in-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div
        className={`relative aspect-[21/9] w-full overflow-hidden bg-gradient-to-br ${product.accent}`}
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 760px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[96px] leading-none font-black text-[var(--color-primary)]/35 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:text-[var(--color-primary)]/55">
              {product.glyph}
            </span>
          </div>
        )}

        {!product.image && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(45deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 18px, rgba(0,0,0,0.18) 18px, rgba(0,0,0,0.18) 19px)",
            }}
          />
        )}

        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[var(--color-primary)] backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        <span className="absolute bottom-3 right-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
          0{Number(index) + 1}
        </span>
      </div>

      <div className="flex flex-col gap-3 p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-[26px] sm:text-[28px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
            {product.title}
          </h3>
          <p className="text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
            {product.description}
          </p>
        </div>

        <a
          href={product.href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="mt-1 inline-flex items-center justify-between gap-3 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 py-3.5 text-[15px] font-bold text-black transition-all duration-300 ease-out hover:bg-[var(--color-primary-hover)] hover:shadow-[var(--shadow-glow)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
        >
          <span>{product.ctaLabel}</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </article>
  );
}
