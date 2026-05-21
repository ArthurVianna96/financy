import type { Reference } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { ArrowDownCircle, ArrowUpCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Field } from "@/components/transactions/Field";
import { SelectInput } from "@/components/transactions/SelectInput";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  CREATE_TRANSACTION,
  UPDATE_TRANSACTION,
} from "@/lib/graphql/mutations/Transaction";
import { LIST_CATEGORIES } from "@/lib/graphql/queries/Categories";
import { cn } from "@/lib/utils";
import type { Category, Transaction, TransactionType } from "@/types";

type TransactionDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: Category[];
  transaction?: Transaction | null;
};

type FormState = {
  type: TransactionType;
  description: string;
  date: string;
  amount: string;
  categoryId: string;
};

function blankForm(categories: Category[]): FormState {
  return {
    type: "DEBIT",
    description: "",
    date: "",
    amount: "",
    categoryId: categories[0]?.id ?? "",
  };
}

function toFormState(transaction: Transaction): FormState {
  return {
    type: transaction.type,
    description: transaction.description,
    date: transaction.date.slice(0, 10),
    amount: transaction.amount,
    categoryId: transaction.categoryId,
  };
}

export function TransactionDialog({
  open,
  onOpenChange,
  categories,
  transaction,
}: TransactionDialogProps) {
  const isEdit = Boolean(transaction);
  const [form, setForm] = useState<FormState>(blankForm(categories));

  useEffect(() => {
    if (!open) return;
    setForm(transaction ? toFormState(transaction) : blankForm(categories));
  }, [open, transaction, categories]);

  const [createTransaction, { loading: creating }] = useMutation(
    CREATE_TRANSACTION,
    {
      refetchQueries: [{ query: LIST_CATEGORIES }],
      update(cache, result) {
        const created = (result.data as { createTransaction?: Transaction })
          ?.createTransaction;
        if (!created) return;
        cache.modify({
          fields: {
            listTransactions(existing: readonly Reference[] = [], { toReference }) {
              const ref = toReference({
                __typename: "TransactionModel",
                id: created.id,
              });
              return ref ? [ref, ...existing] : existing;
            },
          },
        });
      },
    },
  );

  const [updateTransaction, { loading: updating }] = useMutation(
    UPDATE_TRANSACTION,
    {
      refetchQueries: [{ query: LIST_CATEGORIES }],
    },
  );

  const submitting = creating || updating;
  const canSubmit =
    !submitting &&
    form.description.trim().length > 0 &&
    form.date !== "" &&
    form.amount.trim() !== "" &&
    form.categoryId !== "";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;

    const normalizedAmount = form.amount.replace(",", ".").trim();
    if (Number.isNaN(parseFloat(normalizedAmount))) {
      toast.error("Informe um valor válido");
      return;
    }

    const isoDate = new Date(`${form.date}T00:00:00`).toISOString();

    try {
      if (isEdit && transaction) {
        await updateTransaction({
          variables: {
            data: {
              id: transaction.id,
              type: form.type,
              description: form.description.trim(),
              amount: normalizedAmount,
              date: isoDate,
              categoryId: form.categoryId,
            },
          },
        });
        toast.success("Transação atualizada");
      } else {
        await createTransaction({
          variables: {
            data: {
              type: form.type,
              description: form.description.trim(),
              amount: normalizedAmount,
              date: isoDate,
              categoryId: form.categoryId,
            },
          },
        });
        toast.success("Transação criada");
      }
      onOpenChange(false);
    } catch {
      toast.error(
        isEdit
          ? "Não foi possível atualizar a transação"
          : "Não foi possível criar a transação",
      );
    }
  };

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Editar transação" : "Nova transação"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Atualize os dados da transação"
              : "Registre sua despesa ou receita"}
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Type toggle */}
          <div className="grid grid-cols-2 gap-3">
            <TypeButton
              selected={form.type === "DEBIT"}
              tone="danger"
              icon={<ArrowDownCircle className="size-4" />}
              label="Despesa"
              onClick={() => setField("type", "DEBIT")}
            />
            <TypeButton
              selected={form.type === "CREDIT"}
              tone="success"
              icon={<ArrowUpCircle className="size-4" />}
              label="Receita"
              onClick={() => setField("type", "CREDIT")}
            />
          </div>

          <Field id="tx-description" label="Descrição">
            <Input
              id="tx-description"
              placeholder="Ex. Almoço no restaurante"
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
              required
              className="h-11 text-sm"
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field id="tx-date" label="Data">
              <Input
                id="tx-date"
                type="date"
                value={form.date}
                onChange={(event) => setField("date", event.target.value)}
                required
                className="h-11 text-sm"
              />
            </Field>
            <Field id="tx-amount" label="Valor">
              <div className="relative">
                <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-gray-500">
                  R$
                </span>
                <Input
                  id="tx-amount"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={form.amount}
                  onChange={(event) =>
                    setField(
                      "amount",
                      event.target.value.replace(/[^0-9.,]/g, ""),
                    )
                  }
                  required
                  className="h-11 pl-9 text-sm"
                />
              </div>
            </Field>
          </div>

          <Field id="tx-category" label="Categoria">
            <SelectInput
              id="tx-category"
              value={form.categoryId}
              onChange={(value) => setField("categoryId", value)}
              options={
                categories.length === 0
                  ? [{ value: "", label: "Sem categorias cadastradas" }]
                  : [
                      { value: "", label: "Selecione" },
                      ...categories.map((category) => ({
                        value: category.id,
                        label: category.title,
                      })),
                    ]
              }
            />
          </Field>

          <Button
            type="submit"
            className="w-full text-sm"
            disabled={!canSubmit}
          >
            {submitting ? "Salvando…" : "Salvar"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function TypeButton({
  selected,
  tone,
  icon,
  label,
  onClick,
}: {
  selected: boolean;
  tone: "danger" | "success";
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  const selectedClasses =
    tone === "danger"
      ? "border-danger text-danger"
      : "border-success text-success";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex items-center justify-center gap-2 rounded-md border-2 px-4 py-3 text-sm font-medium transition-colors",
        selected
          ? selectedClasses
          : "border-input text-gray-500 hover:border-gray-300",
      )}
    >
      {icon}
      {label}
    </button>
  );
}
