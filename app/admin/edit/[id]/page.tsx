import { notFound } from "next/navigation";
import { AdminShell } from "@/components/AdminShell";
import { ProductForm } from "@/components/ProductForm";
import { storage } from "@/lib/storage";
import { updateProduct } from "../../actions";

type Props = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const product = await storage.get(id);
  if (!product) notFound();

  const action = updateProduct.bind(null, product.id);

  return (
    <AdminShell title={`Editando: ${product.title}`} subtitle={`ID: ${product.id}`}>
      <ProductForm
        product={product}
        action={action}
        submitLabel="Salvar alterações"
      />
    </AdminShell>
  );
}
