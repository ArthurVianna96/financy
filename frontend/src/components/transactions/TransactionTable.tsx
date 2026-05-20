import { Pagination } from "@/components/transactions/Pagination";
import { TransactionRow } from "@/components/transactions/TransactionRow";
import { Card, CardContent } from "@/components/ui/card";
import type { Transaction } from "@/types";

const PAGE_SIZE = 10;

export function TransactionTable({
  loading,
  transactions,
  page,
  onPageChange,
  onDelete,
  onEdit,
}: {
  loading: boolean;
  transactions: Transaction[];
  page: number;
  onPageChange: (page: number) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}) {
  const total = transactions.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pageEnd = Math.min(pageStart + PAGE_SIZE, total);
  const paginated = transactions.slice(pageStart, pageEnd);

  return (
    <Card className="rounded-xl p-0">
      <CardContent className="p-0">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_0.5fr] items-center gap-4 border-b border-gray-200 px-6 py-4 text-xs font-regular tracking-wider text-gray-500 uppercase">
          <div>Descrição</div>
          <div>Data</div>
          <div>Categoria</div>
          <div>Tipo</div>
          <div className="text-right">Valor</div>
          <div className="text-right">Ações</div>
        </div>

        {loading ? (
          <div className="px-6 py-10 text-center text-sm text-gray-500">
            Carregando…
          </div>
        ) : paginated.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-gray-500">
            Nenhuma transação encontrada
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {paginated.map((transaction) => (
              <TransactionRow
                key={transaction.id}
                transaction={transaction}
                onDelete={() => onDelete(transaction.id)}
                onEdit={() => onEdit(transaction.id)}
              />
            ))}
          </ul>
        )}

        {!loading && total > 0 && (
          <div className="flex items-center justify-between border-t border-gray-200 px-6 py-3 text-xs text-gray-500">
            <span>
              {pageStart + 1} a {pageEnd} | {total} resultados
            </span>
            <Pagination
              page={safePage}
              pageCount={pageCount}
              onChange={onPageChange}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
