import { promises as fs } from "node:fs";
import path from "node:path";
import type { Product, ProductInput } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "products.json");

const SEED: Product[] = [
  {
    id: "aceleracao",
    title: "Programa de Aceleração",
    description:
      "Imersão intensiva pra você sair do zero ou destravar a próxima fase do seu e-commerce com método validado.",
    ctaLabel: "QUERO ACELERAR",
    href: "https://zapeecomm.com.br/formsprogramadeaceleracao/",
    badge: "BESTSELLER",
    accent: "from-[#A6E22E]/25 via-[#A6E22E]/5 to-transparent",
    glyph: "▲",
    image: "/banner-aceleracao.png",
    order: 1,
  },
  {
    id: "consultoria-ultra",
    title: "Consultoria Ultra",
    description:
      "Consultoria 1:1 com diagnóstico cirúrgico e plano de ação personalizado pra escalar com previsibilidade.",
    ctaLabel: "APLICAR AGORA",
    href: "https://zapeecomm.com.br/formsconsultoriaultra/",
    badge: "VAGAS LIMITADAS",
    accent: "from-[#B8F240]/25 via-[#A6E22E]/10 to-transparent",
    glyph: "◆",
    image: "/banner-consultoria-ultra.png",
    order: 0,
  },
  {
    id: "zape-ads",
    title: "Zape ADS",
    description:
      "Manda o print do seu painel da Shopee. Em 30 segundos a IA te devolve 3 ações pra aplicar hoje: o que cortar, o que escalar, o que pausar. Sem planilha, sem dashboard, sem curso de analytics.",
    ctaLabel: "ANALISAR MINHA CAMPANHA",
    href: "https://zapeads.com.br",
    badge: "IA · 30 SEGUNDOS",
    accent: "from-[#A6E22E]/30 via-[#3A3A3A]/20 to-transparent",
    glyph: "↑",
    image: "/banner-zape-ads.png",
    order: 2,
  },
  {
    id: "otimify",
    title: "Otimify",
    description:
      "Plataforma de otimização de campanhas que mostra o que cortar, o que escalar e o que testar — sem achismo.",
    ctaLabel: "CONHECER OTIMIFY",
    href: "https://zpc-three.vercel.app",
    badge: "NOVO",
    accent: "from-[#40C4FF]/15 via-[#A6E22E]/15 to-transparent",
    glyph: "⚡",
    image: "/banner-otimify.png",
    order: 3,
  },
  {
    id: "protocolo-roas",
    title: "Protocolo ROAS",
    description:
      "O passo a passo que tirou sellers do ROAS 5 e levou pra ROAS 20+ em menos de 15 dias. Sem mudar produto, sem mudar preço — só ajustando o que o novo algoritmo da Shopee quer ver.",
    ctaLabel: "DESTRAVAR MEU ROAS NA SHOPEE",
    href: "https://zapeecomm.com.br/protocoloroas/",
    accent: "from-[#A6E22E]/35 via-[#B8F240]/10 to-transparent",
    glyph: "▣",
    image: "/protocolo-roas.png",
    order: 5,
  },
  {
    id: "analise-conta",
    title: "Análise de Conta",
    description:
      "Auditoria completa da sua conta de ads. A gente abre, mostra os gargalos e entrega o roteiro pra destravar resultado.",
    ctaLabel: "SOLICITAR ANÁLISE",
    href: "#analise-conta",
    accent: "from-[#FFD600]/15 via-[#A6E22E]/10 to-transparent",
    glyph: "◎",
    image: "/banner-analise-conta.png",
    order: 4,
  },
];

async function ensureFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(SEED, null, 2), "utf8");
  }
}

async function readAll(): Promise<Product[]> {
  await ensureFile();
  const raw = await fs.readFile(DATA_FILE, "utf8");
  const parsed = JSON.parse(raw) as Product[];
  return parsed.sort((a, b) => a.order - b.order);
}

async function writeAll(products: Product[]): Promise<void> {
  await ensureFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf8");
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

async function uniqueId(base: string, exclude?: string): Promise<string> {
  const products = await readAll();
  const taken = new Set(products.filter((p) => p.id !== exclude).map((p) => p.id));
  let candidate = base || `produto-${Date.now()}`;
  let i = 2;
  while (taken.has(candidate)) {
    candidate = `${base}-${i++}`;
  }
  return candidate;
}

export const storage = {
  async list(): Promise<Product[]> {
    return readAll();
  },

  async get(id: string): Promise<Product | null> {
    const items = await readAll();
    return items.find((p) => p.id === id) ?? null;
  },

  async create(input: ProductInput): Promise<Product> {
    const items = await readAll();
    const desiredId = input.id?.trim() ? slugify(input.id) : slugify(input.title);
    const id = await uniqueId(desiredId);
    const order = input.order ?? items.length;
    const product: Product = {
      id,
      title: input.title,
      description: input.description,
      ctaLabel: input.ctaLabel,
      href: input.href,
      badge: input.badge?.trim() ? input.badge.trim() : undefined,
      accent:
        input.accent ||
        "from-[#A6E22E]/25 via-[#A6E22E]/5 to-transparent",
      glyph: input.glyph || "▲",
      image: input.image,
      order,
    };
    items.push(product);
    await writeAll(items);
    return product;
  },

  async update(id: string, patch: Partial<ProductInput>): Promise<Product | null> {
    const items = await readAll();
    const idx = items.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    const current = items[idx];
    const next: Product = {
      ...current,
      ...patch,
      id: current.id,
      order: patch.order ?? current.order,
      badge:
        patch.badge !== undefined
          ? patch.badge.trim()
            ? patch.badge.trim()
            : undefined
          : current.badge,
    };
    items[idx] = next;
    await writeAll(items);
    return next;
  },

  async remove(id: string): Promise<boolean> {
    const items = await readAll();
    const next = items.filter((p) => p.id !== id);
    if (next.length === items.length) return false;
    next.forEach((p, i) => {
      p.order = i;
    });
    await writeAll(next);
    return true;
  },

  async move(id: string, direction: "up" | "down"): Promise<void> {
    const items = await readAll();
    const idx = items.findIndex((p) => p.id === id);
    if (idx === -1) return;
    const swapWith = direction === "up" ? idx - 1 : idx + 1;
    if (swapWith < 0 || swapWith >= items.length) return;
    [items[idx], items[swapWith]] = [items[swapWith], items[idx]];
    items.forEach((p, i) => {
      p.order = i;
    });
    await writeAll(items);
  },
};
