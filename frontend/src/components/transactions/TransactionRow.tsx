import { format } from "date-fns";
import { ArrowDownCircle, ArrowUpCircle, SquarePen, Trash } from "lucide-react";

import { CategoryIcon } from "@/components/CategoryIcon";
import { Button } from "@/components/ui/button";
import { cn, getCategoryColors } from "@/lib/utils";
import type { Transaction, TransactionType } from "@/types";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function formatAmount(amount: string, type: TransactionType): string {
  const value = Math.abs(parseFloat(amount));
  const sign = type === "CREDIT" ? "+" : "-";
  return `${sign} ${currencyFormatter.format(value)}`;
}

export function TransactionRow({
  transaction,
  onDelete,
  onEdit,
}: {
  transaction: Transaction;
  onDelete: () => void;
  onEdit: () => void;
}) {
  const category = transaction.category;
  const isCredit = transaction.type === "CREDIT";
  const tone = isCredit ? "text-success" : "text-danger";
  const categoryPallete = getCategoryColors(category.color);

  return (
    <li className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_0.5fr] items-center gap-4 px-6 py-3 text-sm">
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md",
            categoryPallete.bg,
          )}
          aria-hidden
        >
          {category && (
            <CategoryIcon
              name={category.icon}
              className={cn("size-4", categoryPallete.color)}
            />
          )}
        </span>
        <span className="font-medium text-gray-800">
          {transaction.description}
        </span>
      </div>

      <div className="text-gray-500">
        {format(new Date(transaction.date), "dd/MM/yy")}
      </div>

      <div>
        {category && (
          <span
            className={cn(
              "inline-flex rounded-full px-3 py-1 text-xs font-medium",
              categoryPallete.bg,
              categoryPallete.color,
            )}
          >
            {category.title}
          </span>
        )}
      </div>

      <div className={cn("flex items-center gap-2 text-xs font-medium", tone)}>
        {isCredit ? (
          <ArrowUpCircle className="size-4" />
        ) : (
          <ArrowDownCircle className="size-4" />
        )}
        {isCredit ? "Entrada" : "Saída"}
      </div>

      <div className="text-right font-semibold">
        {formatAmount(transaction.amount, transaction.type)}
      </div>

      <div className="flex items-center justify-end gap-1">
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Excluir transação"
          onClick={onDelete}
          className="text-danger hover:text-danger"
        >
          <Trash />
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Editar transação"
          onClick={onEdit}
          className="text-gray-500"
        >
          <SquarePen />
        </Button>
      </div>
    </li>
  );
}
