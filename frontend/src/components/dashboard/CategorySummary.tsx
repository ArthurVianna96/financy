import { ChevronRight } from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";

import { Card, CardContent } from "@/components/ui/card";
import { cn, formatCurrency, getCategoryColors } from "@/lib/utils";
import type { Category, Transaction } from "@/types";

const TOP_LIMIT = 5;

type CategorySummaryRow = {
  category: Category;
  count: number;
  total: number;
};

export function CategorySummary({
  loading,
  categories,
  transactions,
}: {
  loading: boolean;
  categories: Category[];
  transactions: Transaction[];
}) {
  const rows = useMemo<CategorySummaryRow[]>(() => {
    const totals = new Map<string, { count: number; total: number }>();

    for (const transaction of transactions) {
      if (transaction.type !== "DEBIT") continue;

      const value = parseFloat(transaction.amount);
      if (!Number.isFinite(value)) continue;
      const entry = totals.get(transaction.categoryId) ?? {
        count: 0,
        total: 0,
      };
      entry.count += 1;
      entry.total += value;
      totals.set(transaction.categoryId, entry);
    }

    return categories
      .map((category) => {
        const entry = totals.get(category.id) ?? { count: 0, total: 0 };
        return { category, count: entry.count, total: entry.total };
      })
      .filter((row) => row.count > 0)
      .sort((a, b) => b.total - a.total)
      .slice(0, TOP_LIMIT);
  }, [categories, transactions]);

  return (
    <Card className="rounded-xl p-0">
      <CardContent className="p-0">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-xs tracking-wider text-gray-500 uppercase">
            Categorias
          </h2>
          <Link
            to="/categories"
            className="flex items-center gap-1 text-sm font-medium text-brand-base hover:underline"
          >
            Gerenciar
            <ChevronRight className="size-4" />
          </Link>
        </div>

        {loading ? (
          <div className="px-6 py-10 text-center text-sm text-gray-500">
            Carregando…
          </div>
        ) : rows.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-gray-500">
            Sem despesas neste período
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {rows.map(({ category, count, total }) => {
              const palette = getCategoryColors(category.color);
              return (
                <li
                  key={category.id}
                  className="flex items-center justify-between gap-3 px-6 py-3 text-sm"
                >
                  <span
                    className={cn(
                      "inline-flex rounded-full px-3 py-1 text-xs font-medium",
                      palette.bg,
                      palette.color,
                    )}
                  >
                    {category.title}
                  </span>
                  <div className="flex items-center gap-4 text-gray-500">
                    <span className="text-xs">
                      {count} {count === 1 ? "item" : "itens"}
                    </span>
                    <span className="font-semibold text-gray-800">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
