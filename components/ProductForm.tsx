import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

type Props = {
  product?: Product;
  action: (formData: FormData) => Promise<void>;
  submitLabel: string;
};

const ACCENT_OPTIONS = [
  {
    value: "from-[#A6E22E]/25 via-[#A6E22E]/5 to-transparent",
    label: "Verde clássico",
  },
  {
    value: "from-[#B8F240]/25 via-[#A6E22E]/10 to-transparent",
    label: "Verde claro",
  },
  {
    value: "from-[#A6E22E]/30 via-[#3A3A3A]/20 to-transparent",
    label: "Verde + cinza",
  },
  {
    value: "from-[#40C4FF]/15 via-[#A6E22E]/15 to-transparent",
    label: "Verde + azul",
  },
  {
    value: "from-[#A6E22E]/35 via-[#B8F240]/10 to-transparent",
    label: "Verde forte",
  },
  {
    value: "from-[#FFD600]/15 via-[#A6E22E]/10 to-transparent",
    label: "Verde + dourado",
  },
];

export function ProductForm({ product, action, submitLabel }: Props) {
  const isEdit = !!product;

  return (
    <form
      action={action}
      className="flex flex-col gap-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
    >
      <Field label="Título *" name="title" defaultValue={product?.title} required />

      <Field
        label="Descrição *"
        name="description"
        textarea
        defaultValue={product?.description}
        required
        hint="1-3 linhas. Mostra valor + tom Zape (autoridade, escada, crescimento)."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Link de destino *"
          name="href"
          type="url"
          defaultValue={product?.href}
          placeholder="https://..."
          required
        />
        <Field
          label="Texto do botão"
          name="ctaLabel"
          defaultValue={product?.ctaLabel ?? "Acessar"}
          placeholder="Acessar"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field
          label="Badge (opcional)"
          name="badge"
          defaultValue={product?.badge}
          placeholder="NOVO, BESTSELLER..."
        />
        <Field
          label="Glyph (placeholder s/ imagem)"
          name="glyph"
          defaultValue={product?.glyph ?? "▲"}
          placeholder="▲ ◆ ⚡ ▣ ◎"
        />
        <SelectField
          label="Cor de destaque"
          name="accent"
          defaultValue={product?.accent ?? ACCENT_OPTIONS[0].value}
          options={ACCENT_OPTIONS}
        />
      </div>

      {isEdit && (
        <Field
          label="ID (slug da URL — cuidado ao mudar)"
          name="id"
          defaultValue={product?.id}
          hint="Padrão é gerado do título. Letras minúsculas, hífens, sem acento."
        />
      )}

      <div className="flex flex-col gap-3">
        <label className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
          Imagem (opcional · max 5 MB)
        </label>

        {product?.image && (
          <div className="flex items-center gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-black/30 p-3">
            <div className="relative h-16 w-28 overflow-hidden rounded-[var(--radius-sm)] bg-black">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <span className="text-[13px] text-white">Imagem atual</span>
              <span className="truncate text-[11px] text-[var(--color-text-muted)]">
                {product.image}
              </span>
            </div>
            <label className="flex items-center gap-2 text-[12px] text-[#FF4444]">
              <input type="checkbox" name="removeImage" value="1" />
              Remover
            </label>
          </div>
        )}

        <input
          type="file"
          name="image"
          accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
          className="block w-full text-[13px] text-[var(--color-text-muted)] file:mr-4 file:cursor-pointer file:rounded-[var(--radius-md)] file:border-0 file:bg-[var(--color-primary)] file:px-4 file:py-2 file:text-[13px] file:font-bold file:text-black file:transition-colors hover:file:bg-[var(--color-primary-hover)]"
        />
        <p className="text-[12px] text-[var(--color-text-muted)]">
          Tamanho ideal 1680×720 (ratio 21:9). Sem imagem, mostra glyph estilizado.
        </p>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <Link
          href="/admin"
          className="rounded-[var(--radius-md)] px-5 py-3 text-[14px] font-semibold text-[var(--color-text-muted)] transition-colors hover:text-white"
        >
          Cancelar
        </Link>
        <button
          type="submit"
          className="rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 py-3 text-[14px] font-bold text-black transition-all duration-300 hover:bg-[var(--color-primary-hover)] hover:shadow-[var(--shadow-glow)]"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  type = "text",
  textarea,
  required,
  placeholder,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  placeholder?: string;
  hint?: string;
}) {
  const className =
    "w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-black/40 px-4 py-3 text-[15px] text-white outline-none transition-colors duration-200 focus:border-[var(--color-primary)]";

  return (
    <label className="flex flex-col gap-2">
      <span className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
        {label}
      </span>
      {textarea ? (
        <textarea
          name={name}
          defaultValue={defaultValue}
          required={required}
          placeholder={placeholder}
          rows={3}
          className={`${className} min-h-[88px] resize-y`}
        />
      ) : (
        <input
          type={type}
          name={name}
          defaultValue={defaultValue}
          required={required}
          placeholder={placeholder}
          className={className}
        />
      )}
      {hint && (
        <span className="text-[11px] text-[var(--color-text-muted)]">{hint}</span>
      )}
    </label>
  );
}

function SelectField({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue: string;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
        {label}
      </span>
      <select
        name={name}
        defaultValue={defaultValue}
        className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-black/40 px-4 py-3 text-[14px] text-white outline-none transition-colors duration-200 focus:border-[var(--color-primary)]"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
