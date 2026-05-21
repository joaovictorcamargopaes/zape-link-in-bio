import { Logo } from "@/components/Logo";
import { ProductCard } from "@/components/ProductCard";
import { storage } from "@/lib/storage";

export const revalidate = 0;

export default async function Home() {
  const products = await storage.list();

  return (
    <>
      <div className="bg-glow-top" aria-hidden="true" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-[760px] flex-col gap-12 px-5 pb-16 pt-14 sm:gap-16 sm:px-6 sm:pt-20">
        <Hero />

        <section
          aria-label="Produtos e links Zape"
          className="flex flex-col gap-5 sm:gap-6"
        >
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </section>

        <Footer />
      </main>
    </>
  );
}

function Hero() {
  return (
    <header className="flex flex-col items-center gap-6 text-center fade-in-up">
      <Logo />

      <div className="flex max-w-[460px] flex-col gap-2">
        <p className="text-[17px] sm:text-[18px] font-medium leading-[1.45] text-white">
          Tudo o que você precisa pra{" "}
          <span className="font-bold text-[var(--color-primary)]">
            subir mais um degrau
          </span>
          .
        </p>
        <p className="text-[13px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
          Escolha por onde começar
        </p>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="flex flex-col items-center gap-3 border-t border-[var(--color-border)] pt-10 text-center">
      <span className="text-[18px] font-extrabold tracking-[-0.02em] text-[var(--color-primary)]">
        ZAPE
      </span>
      <p className="text-[12px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
        © {new Date().getFullYear()} Zape Ecomm
      </p>
    </footer>
  );
}
