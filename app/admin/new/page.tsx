import { AdminShell } from "@/components/AdminShell";
import { ProductForm } from "@/components/ProductForm";
import { createProduct } from "../actions";

export default function NewProductPage() {
  return (
    <AdminShell
      title="Novo produto"
      subtitle="Cria mais um card pra link in bio."
    >
      <ProductForm action={createProduct} submitLabel="Criar produto" />
    </AdminShell>
  );
}
