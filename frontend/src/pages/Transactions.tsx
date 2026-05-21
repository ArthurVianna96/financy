import type { Reference } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { endOfMonth, isWithinInterval, startOfMonth } from "date-fns";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import PageHeader from "@/components/PageHeader";
import { TransactionDialog } from "@/components/transactions/TransactionDialog";
import {
  INITIAL_TRANSACTION_FILTERS,
  TransactionFilters,
  type TransactionFiltersState,
} from "@/components/transactions/TransactionFilters";
import { TransactionTable } from "@/components/transactions/TransactionTable";
import { DELETE_TRANSACTION } from "@/lib/graphql/mutations/Transaction";
import { LIST_CATEGORIES } from "@/lib/graphql/queries/Categories";
import { LIST_TRANSACTIONS } from "@/lib/graphql/queries/Transactions";
import type { Category, Transaction } from "@/types";

export default function Transactions() {
  const {
    data: transactionsData,
    loading: transactionsLoading,
    error: transactionsError,
  } = useQuery<{ listTransactions: Transaction[] }>(LIST_TRANSACTIONS);
  const { data: categoriesData, loading: categoriesLoading } = useQuery<{
    listCategories: Category[];
  }>(LIST_CATEGORIES);

  const [filters, setFilters] = useState<TransactionFiltersState>(
    INITIAL_TRANSACTION_FILTERS,
  );
  const [page, setPage] = useState(1);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);

  const transactions = (transactionsData?.listTransactions ??
    []) as Transaction[];
  const categories = (categoriesData?.listCategories ?? []) as Category[];
  const loading = transactionsLoading || categoriesLoading;

  const openCreate = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const openEdit = (id: string) => {
    const target = transactions.find((transaction) => transaction.id === id);
    if (!target) return;
    setEditing(target);
    setDialogOpen(true);
  };

  const [deleteTransaction] = useMutation(DELETE_TRANSACTION, {
    update(cache, _result, { variables }) {
      if (!variables?.id) return;
      cache.modify({
        fields: {
          listTransactions(existing: readonly Reference[] = [], { readField }) {
            return existing.filter(
              (ref) => readField<string>("id", ref) !== variables.id,
            );
          },
        },
      });
    },
    onCompleted: () => toast.success("Transação excluída"),
    onError: () => toast.error("Não foi possível excluir a transação"),
  });

  const handleDelete = (id: string) => {
    deleteTransaction({
      variables: { id },
      optimisticResponse: { deleteTransaction: true },
    });
  };

  const filtered = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    return transactions.filter((transaction) => {
      if (query && !transaction.description.toLowerCase().includes(query)) {
        return false;
      }
      if (filters.type && transaction.type !== filters.type) {
        return false;
      }
      if (filters.categoryId && transaction.categoryId !== filters.categoryId) {
        return false;
      }
      if (filters.period) {
        const [year, month] = filters.period.split("-").map(Number);
        const start = startOfMonth(new Date(year, month - 1, 1));
        const end = endOfMonth(start);
        if (!isWithinInterval(new Date(transaction.date), { start, end })) {
          return false;
        }
      }
      return true;
    });
  }, [transactions, filters]);

  useEffect(() => {
    if (transactionsError) toast.error("Erro ao carregar transações");
  }, [transactionsError]);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transações"
        description="Gerencie todas as suas transações financeiras"
        ctaText="Nova transação"
        onCtaClick={openCreate}
      />

      <TransactionFilters
        filters={filters}
        categories={categories}
        onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
      />

      <TransactionTable
        loading={loading}
        transactions={filtered}
        page={page}
        onPageChange={setPage}
        onDelete={handleDelete}
        onEdit={openEdit}
      />

      <TransactionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        categories={categories}
        transaction={editing}
      />
    </div>
  );
}
