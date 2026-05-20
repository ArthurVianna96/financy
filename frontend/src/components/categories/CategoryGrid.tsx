import { CategoryCard } from "@/components/categories/CategoryCard";
import { Card } from "@/components/ui/card";
import type { Category } from "@/types";

export function CategoryGrid({
  loading,
  categories,
  onDelete,
  onEdit,
}: {
  loading: boolean;
  categories: Category[];
  onDelete: (id: string) => void;
  onEdit: (category: Category) => void;
}) {
  if (loading) {
    return (
      <Card className="rounded-xl">
        <div className="px-6 py-10 text-center text-sm text-gray-500">
          Carregando…
        </div>
      </Card>
    );
  }

  if (categories.length === 0) {
    return (
      <Card className="rounded-xl">
        <div className="px-6 py-10 text-center text-sm text-gray-500">
          Nenhuma categoria cadastrada
        </div>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          onDelete={() => onDelete(category.id)}
          onEdit={() => onEdit(category)}
        />
      ))}
    </div>
  );
}
