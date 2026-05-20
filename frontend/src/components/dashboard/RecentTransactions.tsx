import { format } from "date-fns";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  ChevronRight,
  Plus,
} from "lucide-react";
import { Link } from "react-router-dom";

import { CategoryIcon } from "@/components/CategoryIcon";
import { Card, CardContent } from "@/components/ui/card";
import {
  cn,
  formatSignedCurrency,
  getCategoryColors,
} from "@/lib/utils";
import type { Transaction } from "@/types";

const RECENT_LIMIT = 5;

export function RecentTransactions({
  loading,
  transactions,
  onCreate,
}: {
  loading: boolean;
  transactions: Transaction[];
  onCreate: () => void;
}) {
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, RECENT_LIMIT);

  return (
    <Card className="rounded-xl p-0">
      <CardContent className="p-0">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-xs tracking-wider text-gray-500 uppercase">
            Transações recentes
          </h2>
          <Link
            to="/transactions"
            className="flex items-center gap-1 text-sm font-medium text-brand-base hover:underline"
          >
            Ver todas
            <ChevronRight className="size-4" />
          </Link>
        </div>

        {loading ? (
          <div className="px-6 py-10 text-center text-sm text-gray-500">
            Carregando…
          </div>
        ) : recent.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-gray-500">
            Nenhuma transação cadastrada
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {recent.map((transaction) => (
              <RecentRow key={transaction.id} transaction={transaction} />
            ))}
          </ul>
        )}

        <button
          type="button"
          onClick={onCreate}
          className="flex w-full items-center justify-center gap-2 border-t border-gray-200 px-6 py-4 text-sm font-medium text-brand-base transition-colors hover:bg-gray-100"
        >
          <Plus className="size-4" />
          Nova transação
        </button>
      </CardContent>
    </Card>
  );
}

function RecentRow({ transaction }: { transaction: Transaction }) {
  const category = transaction.category;
  const palette = category ? getCategoryColors(category.color) : null;
  const isCredit = transaction.type === "CREDIT";
  const tone = isCredit ? "text-success" : "text-danger";

  return (
    <li className="flex items-center gap-3 px-6 py-3 text-sm">
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-md",
          palette?.bg ?? "bg-gray-200",
        )}
        aria-hidden
      >
        {category && (
          <CategoryIcon
            name={category.icon}
            className={cn("size-4", palette?.color)}
          />
        )}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-gray-800">
          {transaction.description}
        </p>
        <p className="text-xs text-gray-500">
          {format(new Date(transaction.date), "dd/MM/yy")}
        </p>
      </div>

      {category && palette && (
        <span
          className={cn(
            "inline-flex rounded-full px-3 py-1 text-xs font-medium",
            palette.bg,
            palette.color,
          )}
        >
          {category.title}
        </span>
      )}

      <div className={cn("flex shrink-0 items-center gap-1.5 font-semibold", tone)}>
        <span>{formatSignedCurrency(transaction.amount, transaction.type)}</span>
        {isCredit ? (
          <ArrowUpCircle className="size-4" />
        ) : (
          <ArrowDownCircle className="size-4" />
        )}
      </div>
    </li>
  );
}
