import type { Reference } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { CategoryDialog } from "@/components/categories/CategoryDialog";
import { CategoryGrid } from "@/components/categories/CategoryGrid";
import { CategoryStats } from "@/components/categories/CategoryStats";
import PageHeader from "@/components/PageHeader";
import { DELETE_CATEGORY } from "@/lib/graphql/mutations/Category";
import { LIST_CATEGORIES } from "@/lib/graphql/queries/Categories";
import type { Category } from "@/types";

export default function Categories() {
  const { data, loading, error } = useQuery<{ listCategories: Category[] }>(
    LIST_CATEGORIES,
  );
  const categories = (data?.listCategories ?? []) as Category[];

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const openCreate = () => {
    setEditing(null);
    setDialogOpen(true);
  };
  const openEdit = (category: Category) => {
    setEditing(category);
    setDialogOpen(true);
  };

  const [deleteCategory] = useMutation(DELETE_CATEGORY, {
    update(cache, _result, { variables }) {
      if (!variables?.id) return;
      cache.modify({
        fields: {
          listCategories(existing: readonly Reference[] = [], { readField }) {
            return existing.filter(
              (ref) => readField<string>("id", ref) !== variables.id,
            );
          },
        },
      });
    },
    onCompleted: () => toast.success("Categoria excluída"),
    onError: () => toast.error("Não foi possível excluir a categoria"),
  });

  useEffect(() => {
    if (error) toast.error("Erro ao carregar categorias");
  }, [error]);

  const handleDelete = (id: string) => {
    deleteCategory({
      variables: { id },
      optimisticResponse: { deleteCategory: true },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Categorias"
        description="Organize suas transações por categorias"
        ctaText="Nova categoria"
        onCtaClick={openCreate}
      />

      <CategoryStats categories={categories} />

      <CategoryGrid
        loading={loading}
        categories={categories}
        onDelete={handleDelete}
        onEdit={openEdit}
      />

      <CategoryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        category={editing}
      />
    </div>
  );
}
