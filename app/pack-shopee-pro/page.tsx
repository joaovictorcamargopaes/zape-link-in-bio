import type { Metadata } from "next";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Pack Shopee Pro — A foto que faz o cliente clicar | Zape Ecomm",
  description:
    "Mesma busca, mesmo nicho. Mas o cliente clica no outro. A diferença está na foto. +100 templates Canva no tamanho exato Shopee + 20 banners + aula de IA pra fundos + Canva do zero. R$ 67 à vista.",
  openGraph: {
    title: "Pack Shopee Pro — A foto que faz o cliente clicar na Shopee",
    description:
      "+100 templates + 20 banners + IA pra fundos + Canva do zero. Tudo no tamanho exato Shopee. R$ 67.",
    type: "website",
  },
};

const CHECKOUT_URL = "#checkout";

const includes = [
  {
    n: "01",
    title: "+100 Templates Canva no tamanho exato Shopee",
    desc: "Foto principal, foto secundária, foto de uso, infográfico, comparativo. Você abre, troca a sua foto, ajusta o texto e publica. Sem redimensionar, sem dor de cabeça.",
    value: "R$ 197",
  },
  {
    n: "02",
    title: "+20 Banners pra decorar a sua loja",
    desc: "Banner principal, banner de promoção, banner de coleção, banner de frete. Loja com visual profissional em 15 minutos — sem designer, sem briefing, sem espera.",
    value: "R$ 97",
  },
  {
    n: "03",
    title: "Aula de IA pra fundos profissionais",
    desc: "Você aprende a gerar fundos de estúdio pro seu produto usando IA. Em 3 minutos. Substitui o fotógrafo que cobra R$ 250 a foto.",
    value: "R$ 147",
    badge: "EXCLUSIVO",
  },
  {
    n: "04",
    title: "Aula de Canva do zero ao avançado",
    desc: "Nunca abriu o Canva? Sem problema. Em 1 hora você edita os 100 templates como um designer. Sem termos técnicos, sem rolê.",
    value: "R$ 67",
    badge: "BÔNUS",
  },
];

const pains = [
  "São 23h. Você no Canva refazendo o mesmo banner pela 4ª vez. Nenhum fica bom.",
  "Seu produto é melhor. Mais barato. Tem mais avaliação. Mas o cliente clica no concorrente. Por causa da foto.",
  "Liga o ADS, gasta R$ 200, recebe 47 cliques e zero venda. O ADS funcionou. O ANÚNCIO não.",
  "Designer cobra R$ 80 por foto. Você precisa de 30. Faz a conta.",
  "Aparecer no Top da Busca não basta. Se a foto não para o dedo, o cliente passa direto.",
];

const versus = [
  {
    them: "Pack genérico pra qualquer marketplace",
    us: "Pack feito CIRURGICAMENTE pra Shopee",
  },
  {
    them: "Tamanho 1080×1080 padrão (cortado na Shopee)",
    us: "Tamanho exato Shopee — abre, edita, publica",
  },
  {
    them: "Templates antigos copiados há 2 anos",
    us: "+100 templates novos + IA pra fundos (em 2026)",
  },
  {
    them: "Sem aula. Você vira de cabeça com o Canva.",
    us: "Aula Canva do zero + Aula de IA pra gerar fundos",
  },
  {
    them: "Sem branding, sem foco em quem realmente vende",
    us: "Assinado pelo Zape Ecomm · referência em Shopee",
  },
];

const forWho = [
  "Você abre o Canva, perde 2 horas e o resultado fica amador",
  "Seu anúncio aparece na busca — mas não para o dedo de ninguém",
  "Você quer rodar Shopee ADS, mas sente que o anúncio em si não está pronto",
  "Você cansou de pagar designer R$ 80 a foto",
  "Você quer destacar SEM virar especialista em design",
];

const notForWho = [
  "Quem ainda não abriu loja na Shopee",
  "Quem espera \"hack mágico\" e não tira 30 minutos pra editar um template",
  "Quem acha que \"qualquer foto serve\"",
];

const faqs = [
  {
    q: "Preciso saber usar Canva?",
    a: "Não. Junto com o pack vem a Aula Canva do zero ao avançado. Em 1 hora você edita os templates como um designer — mesmo se nunca abriu o Canva na vida.",
  },
  {
    q: "Os templates funcionam pra qualquer nicho?",
    a: "Sim. Moda, beleza, casa, eletrônicos, esporte, pet, papelaria — todos os templates são editáveis. Você troca foto, troca cor, ajusta texto e o template adapta automaticamente.",
  },
  {
    q: "É no tamanho certo pra Shopee mesmo?",
    a: "Sim. Cada template foi configurado no tamanho EXATO que a Shopee aceita. Você não precisa redimensionar, não precisa cortar, não corre risco da Shopee distorcer a foto.",
  },
  {
    q: "A aula de IA serve pra quem nunca usou IA?",
    a: "Sim. A aula te ensina passo a passo como gerar fundos profissionais pro seu produto usando ferramentas de IA — mesmo nunca tendo usado antes. Substitui contratar fotógrafo de estúdio.",
  },
  {
    q: "Como recebo o acesso depois do pagamento?",
    a: "Imediato. Confirma o pagamento na Ticto e em poucos minutos você recebe o login no e-mail. Plataforma com todos os templates pra baixar e todas as aulas pra assistir quando quiser.",
  },
  {
    q: "Tem garantia?",
    a: "Sim. 15 dias de garantia incondicional. Confiamos tanto no Pack que damos esse prazo pra você ter certeza da escolha — se ele não te entregar o que prometemos, basta nos avisar.",
  },
  {
    q: "Posso usar pra Mercado Livre ou Amazon também?",
    a: "Os templates foram feitos no tamanho exato Shopee. Funcionam tecnicamente em outros marketplaces mas você vai precisar redimensionar. O foco do Pack é Shopee — onde você fatura.",
  },
  {
    q: "Recebo atualizações se vierem templates novos?",
    a: "Sim. Toda atualização de template ou aula extra que entrar no Pack é liberada automaticamente pra quem já comprou. Você não precisa pagar de novo.",
  },
];

export default function PackShopeeProPage() {
  return (
    <>
      <div className="bg-glow-top" aria-hidden="true" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1100px] flex-col gap-20 px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        {/* Top bar */}
        <nav className="flex items-center justify-between">
          <Logo />
          <span className="hidden text-[12px] uppercase tracking-[0.22em] text-[var(--color-text-muted)] sm:block">
            Pack · Shopee · Pro
          </span>
        </nav>

        <Hero />
        <FeaturesBar />

        {/* PAINS */}
        <Section
          eyebrow="Você não está sozinho"
          title={
            <>
              Mesma busca. Mesmo nicho.{" "}
              <span className="text-[var(--color-primary)]">Por que o cliente sempre clica no outro?</span>
            </>
          }
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {pains.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5 text-[15px] sm:text-[16px] leading-[1.5] text-white"
              >
                <span className="mt-0.5 text-[18px] leading-none text-[#FF4444]">✕</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* VERSUS — Eles vs Nós */}
        <Versus />

        {/* SOLUÇÃO / PACK */}
        <Section
          eyebrow="O que tem dentro"
          title={
            <>
              Tudo que separa o anúncio que{" "}
              <span className="text-[var(--color-primary)]">vende</span> do anúncio que{" "}
              <span className="text-[#FF4444]">some.</span>
            </>
          }
          description="Cinco peças que se completam. Sem peça solta, sem enchimento. Cada uma resolve uma etapa que o vendedor Shopee real trava todo dia."
        >
          <div className="flex flex-col gap-4">
            {includes.map((item) => (
              <IncludeCard key={item.n} {...item} />
            ))}
          </div>
        </Section>

        {/* PARA QUEM É */}
        <Section
          eyebrow="É pra você se..."
          title={
            <>
              Se você se identifica com{" "}
              <span className="text-[var(--color-primary)]">2 ou mais</span> dessas frases — o Pack é
              pra você.
            </>
          }
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {forWho.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/5 p-5 text-[15px] leading-[1.5] text-white"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-[12px] font-bold text-black">
                  ✓
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-black/40 p-6">
            <span className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
              Pra ser honesto: NÃO é pra você se...
            </span>
            <ul className="flex flex-col gap-2 pt-1">
              {notForWho.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-[14px] leading-[1.5] text-[var(--color-text-muted)]"
                >
                  <span className="mt-0.5 text-[#FF4444]">✕</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <BridgeProtocolo />
        <Guarantee />
        <Pricing />

        {/* FAQ */}
        <Section
          eyebrow="Dúvidas que outros sellers fizeram"
          title={
            <>
              Tira a sua dúvida e{" "}
              <span className="text-[var(--color-primary)]">decide com calma.</span>
            </>
          }
        >
          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                className="group rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5 transition-all duration-300 hover:border-[var(--color-primary)]/40"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-[15px] sm:text-[16px] font-bold text-white">
                  <span>
                    <span className="mr-3 font-mono text-[12px] text-[var(--color-primary)]">
                      0{i + 1}
                    </span>
                    {f.q}
                  </span>
                  <span className="text-[var(--color-primary)] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[14px] leading-[1.65] text-[var(--color-text-muted)]">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </Section>

        <FinalCta />

        {/* FOOTER */}
        <footer className="flex flex-col items-center gap-3 border-t border-[var(--color-border)] pt-10 text-center">
          <span className="text-[18px] font-extrabold tracking-[-0.02em] text-[var(--color-primary)]">
            ZAPE ECOMM
          </span>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
            © {new Date().getFullYear()} · Pack Shopee Pro · Pagamento seguro via Ticto
          </p>
        </footer>
      </main>
    </>
  );
}

/* ───────────── HERO ───────────── */
function Hero() {
  return (
    <header className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 fade-in-up">
      {/* Coluna ESQUERDA — Texto */}
      <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
        <span className="rounded-full border border-[var(--color-primary)]/40 bg-[var(--color-primary)]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
          Pra vendedor Shopee · Pack Shopee Pro
        </span>

        <h1 className="max-w-[640px] text-[40px] font-black leading-[1.03] tracking-[-0.02em] text-white sm:text-[54px] lg:text-[64px]">
          Seu anúncio tem{" "}
          <span className="text-[var(--color-primary)]">2 segundos</span> para chamar atenção do
          cliente.{" "}
          <span className="text-[var(--color-primary)]">A foto decide tudo.</span>
        </h1>

        <p className="max-w-[560px] text-[15px] leading-[1.55] text-[var(--color-text-muted)] sm:text-[17px]">
          <strong className="text-white">+100 templates Canva</strong> no{" "}
          <strong className="text-white">tamanho exato Shopee</strong> +{" "}
          <strong className="text-white">20 banners</strong> pra decorar a loja +{" "}
          <strong className="text-white">aula de IA</strong> pra gerar fundos +{" "}
          <strong className="text-[var(--color-primary)]">Canva do zero</strong>.
        </p>

        <p className="max-w-[520px] text-[15px] sm:text-[16px] font-bold leading-[1.4] text-white">
          Você abre, troca a foto, publica.{" "}
          <span className="text-[var(--color-primary)]">E vende.</span>
        </p>

        <div className="flex flex-col items-center gap-3 pt-2 lg:items-start">
          <a
            href={CHECKOUT_URL}
            className="group inline-flex items-center justify-center gap-3 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-8 py-4 text-[16px] sm:text-[18px] font-extrabold text-black transition-all duration-300 ease-out hover:bg-[var(--color-primary-hover)] hover:shadow-[var(--shadow-glow)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
          >
            <span>Quero o Pack Shopee Pro — R$ 67</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="M13 5l7 7-7 7" />
            </svg>
          </a>
          <p className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            12x de R$ 6,77 · Acesso imediato · Garantia 15 dias
          </p>
        </div>
      </div>

      {/* Coluna DIREITA — Visual */}
      <ShopeeAdMockup />
    </header>
  );
}

/* ───────────── SHOPEE AD MOCKUP ───────────── */
function ShopeeAdMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-primary)]/15 via-[var(--color-surface)] to-black p-5 sm:p-7">
        {/* Glow radial */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 30%, rgba(166,226,46,0.18), transparent 60%)",
          }}
        />

        {/* Status bar fake */}
        <div className="relative mb-5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
          <span className="font-bold text-[var(--color-primary)]">Shopee · Loja Pro</span>
          <span className="font-mono">17:45</span>
        </div>

        {/* Product card mock */}
        <div className="relative flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-black/60 p-4 backdrop-blur sm:p-5">
          {/* Image placeholder com "+100 templates como este" */}
          <div className="relative aspect-square overflow-hidden rounded-[var(--radius-md)] bg-gradient-to-br from-[var(--color-primary)]/40 via-[var(--color-primary)]/10 to-black">
            {/* Pattern de fundo */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background:
                  "repeating-linear-gradient(45deg, rgba(0,0,0,0.4) 0 12px, transparent 12px 24px)",
              }}
            />
            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-center">
              <span className="text-[44px] sm:text-[56px] font-black leading-none text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
                +100
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
                templates como este
              </span>
            </div>
            {/* Badge frete grátis */}
            <span className="absolute left-2 top-2 rounded-full bg-[var(--color-primary)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-black">
              Frete Grátis
            </span>
          </div>

          {/* Título do produto fake */}
          <p className="text-[13px] sm:text-[14px] font-bold leading-[1.3] text-white">
            Produto Top da Categoria · Edição Pro Shopee
          </p>

          {/* Price + reviews */}
          <div className="flex items-end justify-between gap-3">
            <div className="flex flex-col">
              <span className="text-[18px] sm:text-[22px] font-black text-[var(--color-primary)]">
                R$ 89,90
              </span>
              <span className="text-[10px] text-[var(--color-text-muted)] line-through">
                R$ 149,90
              </span>
            </div>
            <div className="flex flex-col items-end text-[10px] text-[var(--color-text-muted)]">
              <span className="text-[var(--color-primary)]">★★★★★ 4.9</span>
              <span>9.2k vendidos</span>
            </div>
          </div>
        </div>

        {/* Badge flutuante "Tamanho exato Shopee" */}
        <div className="absolute -right-2 top-[44%] rotate-[6deg] rounded-full border border-[var(--color-primary)] bg-black px-3 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-primary)] shadow-[var(--shadow-glow)] sm:-right-3 sm:px-4 sm:py-2">
          Tamanho exato Shopee ✓
        </div>

        {/* Badge "ANÚNCIO" topo direito */}
        <div className="absolute -left-2 top-[12%] -rotate-[8deg] rounded-[var(--radius-sm)] bg-[var(--color-primary)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
          Anúncio Shopee
        </div>
      </div>
    </div>
  );
}

/* ───────────── FEATURES BAR ───────────── */
function FeaturesBar() {
  const features = [
    {
      title: "+100 Templates",
      desc: "Tamanho exato Shopee, editáveis no Canva",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-6 w-6">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      title: "+20 Banners",
      desc: "Pra decorar sua loja em poucos cliques",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-6 w-6">
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M3 12h18" />
        </svg>
      ),
    },
    {
      title: "IA pra Fundos",
      desc: "Substitui estúdio fotográfico em minutos",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-6 w-6">
          <path d="M12 2v3" />
          <path d="M12 19v3" />
          <path d="M4.93 4.93l2.12 2.12" />
          <path d="M16.95 16.95l2.12 2.12" />
          <path d="M2 12h3" />
          <path d="M19 12h3" />
          <path d="M4.93 19.07l2.12-2.12" />
          <path d="M16.95 7.05l2.12-2.12" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      ),
    },
    {
      title: "Canva do Zero",
      desc: "Aula completa inclusa, mesmo se nunca usou",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-6 w-6">
          <path d="M20 7L9 18l-5-5" />
        </svg>
      ),
    },
  ];

  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 fade-in-up">
      {features.map((f) => (
        <div
          key={f.title}
          className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5 transition-all duration-300 hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-surface)]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
            {f.icon}
          </span>
          <h3 className="text-[16px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white">
            {f.title}
          </h3>
          <p className="text-[13px] leading-[1.5] text-[var(--color-text-muted)]">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}

/* ───────────── SECTION ───────────── */
function Section({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-8 fade-in-up">
      <div className="flex flex-col gap-4">
        <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
          {eyebrow}
        </span>
        <h2 className="max-w-[860px] text-[32px] font-black leading-[1.08] tracking-[-0.02em] text-white sm:text-[44px]">
          {title}
        </h2>
        {description && (
          <p className="max-w-[720px] text-[15px] sm:text-[17px] leading-[1.55] text-[var(--color-text-muted)]">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

/* ───────────── VERSUS ───────────── */
function Versus() {
  return (
    <section className="flex flex-col gap-8 fade-in-up">
      <div className="flex flex-col gap-4">
        <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
          Por que não é mais um Pack genérico
        </span>
        <h2 className="max-w-[860px] text-[32px] font-black leading-[1.08] tracking-[-0.02em] text-white sm:text-[44px]">
          Pack genérico vs.{" "}
          <span className="text-[var(--color-primary)]">Pack Shopee Pro.</span>
        </h2>
        <p className="max-w-[720px] text-[15px] sm:text-[17px] leading-[1.55] text-[var(--color-text-muted)]">
          A maioria dos packs de marketplace vende a mesma coisa pra Mercado Livre, Amazon, Magalu
          e Shopee. Resultado: nada funciona perfeito em lugar nenhum. Esse Pack foi feito CIRURGICAMENTE pra Shopee.
        </p>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)]">
        <div className="grid grid-cols-2 border-b border-[var(--color-border)] bg-black">
          <div className="border-r border-[var(--color-border)] p-5 sm:p-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF4444]">
              Pack genérico
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
              Pack Shopee Pro
            </span>
          </div>
        </div>
        {versus.map((row, i) => (
          <div
            key={row.us}
            className={`grid grid-cols-2 ${
              i < versus.length - 1 ? "border-b border-[var(--color-border)]" : ""
            }`}
          >
            <div className="flex items-start gap-2 border-r border-[var(--color-border)] bg-[var(--color-surface)]/40 p-5 text-[14px] sm:p-6 sm:text-[15px] text-[var(--color-text-muted)]">
              <span className="mt-0.5 text-[#FF4444]">✕</span>
              <span>{row.them}</span>
            </div>
            <div className="flex items-start gap-2 bg-[var(--color-primary)]/5 p-5 text-[14px] font-medium sm:p-6 sm:text-[15px] text-white">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-[12px] font-bold text-black">
                ✓
              </span>
              <span>{row.us}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────── INCLUDE CARD ───────────── */
function IncludeCard({
  n,
  title,
  desc,
  value,
  badge,
}: {
  n: string;
  title: string;
  desc: string;
  value: string;
  badge?: string;
}) {
  return (
    <article className="group relative flex flex-col gap-4 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--color-primary)]/40 hover:shadow-[var(--shadow-glow)] sm:flex-row sm:items-center sm:gap-6 sm:p-7">
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-black font-mono text-[18px] font-bold text-[var(--color-primary)]">
          {n}
        </span>
        {badge && (
          <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black sm:hidden">
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-[18px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white sm:text-[20px]">
            {title}
          </h3>
          {badge && (
            <span className="hidden rounded-full bg-[var(--color-primary)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black sm:inline-block">
              {badge}
            </span>
          )}
        </div>
        <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
          {desc}
        </p>
      </div>

      <div className="flex flex-col items-start sm:items-end">
        <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
          Valor individual
        </span>
        <span className="text-[20px] font-extrabold text-white line-through opacity-50 sm:text-[22px]">
          {value}
        </span>
      </div>
    </article>
  );
}

/* ───────────── BRIDGE PROTOCOLO ───────────── */
function BridgeProtocolo() {
  return (
    <section className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-primary)]/30 bg-gradient-to-br from-[var(--color-primary)]/10 via-black to-black p-8 sm:p-12 fade-in-up">
      <div className="flex flex-col gap-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
          Pra quem vai além
        </span>
        <h2 className="max-w-[800px] text-[26px] sm:text-[36px] font-black leading-[1.12] tracking-[-0.02em] text-white">
          O Pack arruma a{" "}
          <span className="text-[var(--color-primary)]">vitrine.</span> Mas vitrine bonita sem ADS
          calibrado{" "}
          <span className="text-[var(--color-primary)]">ainda não vira venda no automático.</span>
        </h2>
        <p className="max-w-[720px] text-[14px] sm:text-[16px] leading-[1.65] text-[var(--color-text-muted)]">
          Anúncio bonito é UMA das 4 configurações que destravam o ROAS na Shopee. Pra travar
          ROAS acima de 20 — e gastar com ADS sem queimar caixa — são as outras 3 que entram em jogo.{" "}
          <strong className="text-white">
            Mais de 5.000 vendedores já aplicaram o Protocolo ROAS pra fechar o ciclo completo.
          </strong>
        </p>
        <a
          href="https://zapeecomm.com.br/protocoloroas/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 text-[14px] font-bold text-[var(--color-primary)] underline-offset-4 hover:underline"
        >
          Conhecer o Protocolo ROAS
          <span>→</span>
        </a>
      </div>
    </section>
  );
}

/* ───────────── GUARANTEE ───────────── */
function Guarantee() {
  return (
    <section className="flex flex-col items-center gap-6 rounded-[var(--radius-xl)] border border-[var(--color-primary)]/40 bg-black p-8 text-center sm:p-12 fade-in-up">
      <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[var(--color-primary)] bg-[var(--color-primary)]/10">
        <span className="font-mono text-[26px] font-bold text-[var(--color-primary)]">15</span>
      </div>
      <h2 className="max-w-[760px] text-[26px] sm:text-[36px] font-black leading-[1.12] tracking-[-0.02em] text-white">
        Garantia incondicional de{" "}
        <span className="text-[var(--color-primary)]">15 dias.</span>
      </h2>
      <p className="max-w-[660px] text-[14px] sm:text-[17px] leading-[1.65] text-[var(--color-text-muted)]">
        Confiamos tanto no que está dentro do Pack que damos{" "}
        <strong className="text-white">15 dias inteiros</strong> pra você ter certeza da escolha.
        Se ele não te entregar exatamente o que prometemos aqui,{" "}
        <strong className="text-white">basta nos avisar.</strong> Quem assume o risco somos
        nós — porque conhecemos o valor do que tem dentro.
      </p>
    </section>
  );
}

/* ───────────── PRICING ───────────── */
function Pricing() {
  return (
    <section
      id="checkout"
      className="relative flex flex-col items-center gap-8 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-primary)] bg-gradient-to-br from-black via-black to-[var(--color-primary)]/10 p-8 text-center sm:p-14 fade-in-up"
    >
      <span className="rounded-full bg-[var(--color-primary)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-black">
        Oferta de lançamento
      </span>

      <div className="flex flex-col gap-3">
        <span className="text-[14px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
          Tudo separado custaria{" "}
          <span className="text-white line-through opacity-60">R$ 508</span>
        </span>
        <h2 className="text-[28px] sm:text-[40px] font-black leading-[1.1] tracking-[-0.02em] text-white">
          Hoje você leva o pacote inteiro por
        </h2>
        <div className="mt-2 flex items-end justify-center gap-2">
          <span className="text-[16px] font-bold text-[var(--color-text-muted)]">12x de</span>
          <span className="text-[74px] sm:text-[120px] font-black leading-none tracking-[-0.04em] text-[var(--color-primary)]">
            R$ 6,77
          </span>
        </div>
        <span className="text-[18px] font-bold text-white">ou R$ 67 à vista</span>
        <span className="text-[13px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
          Menos do que você gasta com almoço numa segunda-feira.
        </span>
      </div>

      <a
        href={CHECKOUT_URL}
        className="group inline-flex items-center justify-center gap-3 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-10 py-5 text-[18px] sm:text-[22px] font-extrabold text-black transition-all duration-300 ease-out hover:bg-[var(--color-primary-hover)] hover:shadow-[var(--shadow-glow)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      >
        <span>Quero garantir agora — R$ 67</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="M13 5l7 7-7 7" />
        </svg>
      </a>

      <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
        <li>✓ Acesso imediato após pagamento</li>
        <li>✓ Garantia incondicional 15 dias</li>
        <li>✓ Pagamento seguro Ticto</li>
      </ul>
    </section>
  );
}

/* ───────────── FINAL CTA ───────────── */
function FinalCta() {
  return (
    <section className="flex flex-col items-center gap-6 text-center fade-in-up">
      <h2 className="max-w-[800px] text-[28px] sm:text-[42px] font-black leading-[1.1] tracking-[-0.02em] text-white">
        Amanhã você pode abrir o Canva e em 5 minutos ter seu anúncio Shopee{" "}
        <span className="text-[var(--color-primary)]">pronto pra vender.</span>
      </h2>
      <p className="max-w-[640px] text-[15px] sm:text-[17px] leading-[1.55] text-[var(--color-text-muted)]">
        Ou pode continuar refazendo banner no Canva às 23h. A decisão é sua.{" "}
        <strong className="text-white">Garantia incondicional de 15 dias</strong> pra você decidir
        com calma.
      </p>
      <a
        href={CHECKOUT_URL}
        className="group inline-flex items-center justify-center gap-3 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-8 py-4 text-[16px] sm:text-[18px] font-extrabold text-black transition-all duration-300 ease-out hover:bg-[var(--color-primary-hover)] hover:shadow-[var(--shadow-glow)]"
      >
        <span>Quero o Pack Shopee Pro — R$ 67</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
        >
          <path d="M5 12h14" />
          <path d="M13 5l7 7-7 7" />
        </svg>
      </a>
    </section>
  );
}
