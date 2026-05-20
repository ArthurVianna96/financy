import { Search } from "lucide-react";

import { Field } from "@/components/transactions/Field";
import { SelectInput } from "@/components/transactions/SelectInput";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { buildPeriodOptions } from "@/lib/utils";
import type { Category, TransactionType } from "@/types";

export type TransactionFiltersState = {
  search: string;
  type: "" | TransactionType;
  categoryId: string;
  period: string;
};

export const INITIAL_TRANSACTION_FILTERS: TransactionFiltersState = {
  search: "",
  type: "",
  categoryId: "",
  period: "",
};

const PERIOD_OPTIONS = buildPeriodOptions();

export function TransactionFilters({
  filters,
  categories,
  onChange,
}: {
  filters: TransactionFiltersState;
  categories: Category[];
  onChange: (patch: Partial<TransactionFiltersState>) => void;
}) {
  return (
    <Card className="rounded-xl p-4 px-2">
      <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field id="filter-search" label="Buscar">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
            <Input
              id="filter-search"
              placeholder="Buscar por descrição"
              value={filters.search}
              onChange={(event) => onChange({ search: event.target.value })}
              className="h-11 pl-9 text-sm"
            />
          </div>
        </Field>

        <Field id="filter-type" label="Tipo">
          <SelectInput
            id="filter-type"
            value={filters.type}
            onChange={(value) =>
              onChange({ type: value as "" | TransactionType })
            }
            options={[
              { value: "", label: "Todos" },
              { value: "CREDIT", label: "Entrada" },
              { value: "DEBIT", label: "Saída" },
            ]}
          />
        </Field>

        <Field id="filter-category" label="Categoria">
          <SelectInput
            id="filter-category"
            value={filters.categoryId}
            onChange={(value) => onChange({ categoryId: value })}
            options={[
              { value: "", label: "Todas" },
              ...categories.map((category) => ({
                value: category.id,
                label: category.title,
              })),
            ]}
          />
        </Field>

        <Field id="filter-period" label="Período">
          <SelectInput
            id="filter-period"
            value={filters.period}
            onChange={(value) => onChange({ period: value })}
            options={[{ value: "", label: "Todos" }, ...PERIOD_OPTIONS]}
          />
        </Field>
      </CardContent>
    </Card>
  );
}
