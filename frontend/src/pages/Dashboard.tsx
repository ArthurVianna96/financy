import { useQuery } from "@apollo/client/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { CategorySummary } from "@/components/dashboard/CategorySummary";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { TransactionDialog } from "@/components/transactions/TransactionDialog";
import { LIST_CATEGORIES } from "@/lib/graphql/queries/Categories";
import { LIST_TRANSACTIONS } from "@/lib/graphql/queries/Transactions";
import type { Category, Transaction } from "@/types";

export default function Dashboard() {
  const {
    data: transactionsData,
    loading: transactionsLoading,
    error: transactionsError,
  } = useQuery<{ listTransactions: Transaction[] }>(LIST_TRANSACTIONS);
  const {
    data: categoriesData,
    loading: categoriesLoading,
    error: categoriesError,
  } = useQuery<{ listCategories: Category[] }>(LIST_CATEGORIES);

  const transactions = (transactionsData?.listTransactions ??
    []) as Transaction[];
  const categories = (categoriesData?.listCategories ?? []) as Category[];

  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    if (transactionsError) toast.error("Erro ao carregar transações");
  }, [transactionsError]);

  useEffect(() => {
    if (categoriesError) toast.error("Erro ao carregar categorias");
  }, [categoriesError]);

  return (
    <div className="space-y-4">
      <DashboardStats transactions={transactions} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentTransactions
            loading={transactionsLoading}
            transactions={transactions}
            onCreate={() => setDialogOpen(true)}
          />
        </div>
        <div>
          <CategorySummary
            loading={transactionsLoading || categoriesLoading}
            categories={categories}
            transactions={transactions}
          />
        </div>
      </div>

      <TransactionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        categories={categories}
      />
    </div>
  );
}
