export type Product = {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  badge?: string;
  /** Tailwind background classes for the placeholder gradient. */
  accent: string;
  /** Glyph shown when no image is set. */
  glyph: string;
  /** Optional image URL (relative to /public). */
  image?: string;
  /** Display order — lower comes first. */
  order: number;
};

export type ProductInput = Omit<Product, "id" | "order"> & {
  id?: string;
  order?: number;
};
