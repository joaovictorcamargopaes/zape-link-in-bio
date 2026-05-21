"use server";

import { promises as fs } from "node:fs";
import path from "node:path";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { storage } from "@/lib/storage";
import type { ProductInput } from "@/lib/types";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

function extOf(mime: string): string {
  switch (mime) {
    case "image/png":
      return "png";
    case "image/jpeg":
      return "jpg";
    case "image/webp":
      return "webp";
    case "image/gif":
      return "gif";
    case "image/svg+xml":
      return "svg";
    default:
      return "bin";
  }
}

async function saveImage(file: File): Promise<string> {
  if (!ALLOWED.has(file.type)) {
    throw new Error(`Formato não suportado: ${file.type || "desconhecido"}`);
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Imagem maior que 5 MB.");
  }
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const buf = Buffer.from(await file.arrayBuffer());
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extOf(file.type)}`;
  await fs.writeFile(path.join(UPLOAD_DIR, name), buf);
  return `/uploads/${name}`;
}

function readForm(formData: FormData): ProductInput {
  const get = (key: string) => {
    const v = formData.get(key);
    return typeof v === "string" ? v.trim() : "";
  };

  return {
    id: get("id") || undefined,
    title: get("title"),
    description: get("description"),
    ctaLabel: get("ctaLabel") || "Acessar",
    href: get("href") || "#",
    badge: get("badge") || undefined,
    accent:
      get("accent") || "from-[#A6E22E]/25 via-[#A6E22E]/5 to-transparent",
    glyph: get("glyph") || "▲",
  };
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function createProduct(formData: FormData) {
  const input = readForm(formData);
  if (!input.title) throw new Error("Título é obrigatório.");

  const file = formData.get("image");
  if (file instanceof File && file.size > 0) {
    input.image = await saveImage(file);
  }

  await storage.create(input);
  revalidateAll();
  redirect("/admin");
}

export async function updateProduct(id: string, formData: FormData) {
  const input = readForm(formData);
  if (!input.title) throw new Error("Título é obrigatório.");

  const patch: Partial<ProductInput> = { ...input };
  delete patch.id;

  const file = formData.get("image");
  if (file instanceof File && file.size > 0) {
    patch.image = await saveImage(file);
  } else if (formData.get("removeImage") === "1") {
    patch.image = undefined;
  }

  await storage.update(id, patch);
  revalidateAll();
  redirect("/admin");
}

export async function deleteProduct(formData: FormData) {
  const id = formData.get("id");
  if (typeof id !== "string") return;
  await storage.remove(id);
  revalidateAll();
}

export async function moveProduct(formData: FormData) {
  const id = formData.get("id");
  const direction = formData.get("direction");
  if (typeof id !== "string") return;
  if (direction !== "up" && direction !== "down") return;
  await storage.move(id, direction);
  revalidateAll();
}
