import { ArrowDownCircle, ArrowUpCircle, Wallet } from "lucide-react";
import { useMemo, type ReactNode } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";
import type { Transaction } from "@/types";

export function DashboardStats({
  transactions,
}: {
  transactions: Transaction[];
}) {
  const { balance, monthlyIncome, monthlyExpense } = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    let balance = 0;
    let monthlyIncome = 0;
    let monthlyExpense = 0;

    for (const transaction of transactions) {
      const value = parseFloat(transaction.amount);
      if (!Number.isFinite(value)) continue;

      let signed: number;
      if (transaction.type === "CREDIT") {
        signed = value;
        monthlyIncome += value;
      } else {
        signed = -value;
        monthlyExpense += value;
      }

      balance += signed;

      const date = new Date(transaction.date);
      if (
        date.getFullYear() === currentYear &&
        date.getMonth() === currentMonth
      ) {
        if (transaction.type === "CREDIT") monthlyIncome += value;
        else monthlyExpense += value;
      }
    }

    return { balance, monthlyIncome, monthlyExpense };
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatCard
        icon={
          <span className="flex size-9 items-center justify-center rounded-md bg-purple-light text-purple-base">
            <Wallet className="size-4" />
          </span>
        }
        label="Saldo total"
        value={formatCurrency(balance)}
      />
      <StatCard
        icon={
          <span className="flex size-9 items-center justify-center rounded-md bg-green-light text-green-base">
            <ArrowUpCircle className="size-4" />
          </span>
        }
        label="Receitas do mês"
        value={formatCurrency(monthlyIncome)}
      />
      <StatCard
        icon={
          <span className="flex size-9 items-center justify-center rounded-md bg-red-light text-red-base">
            <ArrowDownCircle className="size-4" />
          </span>
        }
        label="Despesas do mês"
        value={formatCurrency(monthlyExpense)}
      />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  valueClassName,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  valueClassName?: string;
}) {
  return (
    <Card className="rounded-xl p-0">
      <CardContent className="flex flex-col gap-4 p-6">
        <div className="flex items-center gap-3">
          {icon}
          <span className="text-xs tracking-wider text-gray-500 uppercase">
            {label}
          </span>
        </div>
        <p className={cn("text-2xl font-bold text-gray-800", valueClassName)}>
          {value}
        </p>
      </CardContent>
    </Card>
  );
}
