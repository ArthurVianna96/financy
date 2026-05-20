import { ArrowDownUp, Tag } from "lucide-react";
import { useMemo, type ReactNode } from "react";

import { CategoryIcon } from "@/components/CategoryIcon";
import { Card, CardContent } from "@/components/ui/card";
import { cn, getCategoryColors } from "@/lib/utils";
import type { Category } from "@/types";

export function CategoryStats({ categories }: { categories: Category[] }) {
  const totalTransactions = useMemo(
    () =>
      categories.reduce(
        (sum, category) => sum + (category.transactionsCount ?? 0),
        0,
      ),
    [categories],
  );

  const mostUsed = useMemo(() => {
    if (categories.length === 0) return null;
    return [...categories].sort(
      (a, b) => (b.transactionsCount ?? 0) - (a.transactionsCount ?? 0),
    )[0];
  }, [categories]);

  const mostUsedPalette = mostUsed ? getCategoryColors(mostUsed.color) : null;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatCard
        icon={
          <span className="flex size-10 items-start justify-center rounded-md text-gray-500">
            <Tag className="size-6" />
          </span>
        }
        value={categories.length}
        label="Total de categorias"
      />
      <StatCard
        icon={
          <span className="flex size-10 items-start justify-center rounded-md">
            <ArrowDownUp className="size-6 text-purple-base" />
          </span>
        }
        value={totalTransactions}
        label="Total de transações"
      />
      <StatCard
        icon={
          mostUsed && mostUsedPalette ? (
            <span className="flex size-10 items-start justify-center rounded-md">
              <CategoryIcon
                name={mostUsed.icon}
                className={cn("size-6", mostUsedPalette.color)}
              />
            </span>
          ) : (
            <span className="flex size-10 items-center justify-center rounded-md text-gray-400">
              —
            </span>
          )
        }
        value={mostUsed?.title ?? "—"}
        label="Categoria mais utilizada"
      />
    </div>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: ReactNode;
  value: ReactNode;
  label: string;
}) {
  return (
    <Card className="rounded-xl p-0">
      <CardContent className="flex items-center gap-4 p-6">
        {icon}
        <div className="flex flex-col gap-1">
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          <p className="text-xs tracking-wider text-gray-500 uppercase">
            {label}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
