import { SquarePen, Trash } from "lucide-react";

import { CategoryIcon } from "@/components/CategoryIcon";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn, getCategoryColors } from "@/lib/utils";
import type { Category } from "@/types";

export function CategoryCard({
  category,
  onDelete,
  onEdit,
}: {
  category: Category;
  onDelete: () => void;
  onEdit: () => void;
}) {
  const palette = getCategoryColors(category.color);
  const count = category.transactionsCount ?? 0;

  return (
    <Card className="rounded-xl p-0">
      <CardContent className="flex flex-col gap-5 p-6">
        <div className="flex items-start justify-between gap-2">
          <span
            className={cn(
              "flex size-9 items-center justify-center rounded-md",
              palette.bg,
            )}
            aria-hidden
          >
            <CategoryIcon
              name={category.icon}
              className={cn("size-4", palette.color)}
            />
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Excluir categoria"
              onClick={onDelete}
              className="text-danger hover:text-danger"
            >
              <Trash />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Editar categoria"
              onClick={onEdit}
              className="text-gray-500"
            >
              <SquarePen />
            </Button>
          </div>
        </div>

        <div className="space-y-1">
          <p className="font-bold text-gray-800">{category.title}</p>
          {category.description && (
            <p className="text-sm text-gray-500">{category.description}</p>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex rounded-full px-3 py-1 text-xs font-medium",
              palette.bg,
              palette.color,
            )}
          >
            {category.title}
          </span>
          <span className="text-sm text-gray-500">
            {count} {count === 1 ? "item" : "itens"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
