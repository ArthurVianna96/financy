import type { Reference } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { CategoryIcon } from "@/components/CategoryIcon";
import { Field } from "@/components/transactions/Field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CREATE_CATEGORY,
  UPDATE_CATEGORY,
} from "@/lib/graphql/mutations/Category";
import {
  CATEGORY_COLOR_OPTIONS,
  CATEGORY_ICON_OPTIONS,
  cn,
  getCategoryColors,
  type CategoryColor,
} from "@/lib/utils";
import type { Category } from "@/types";

type CategoryDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: Category | null;
};

type FormState = {
  title: string;
  description: string;
  icon: string;
  color: CategoryColor;
};

type SetFieldDispatcher<K extends keyof FormState> = (
  key: K,
  value: FormState[K],
) => void;

const BLANK_FORM: FormState = {
  title: "",
  description: "",
  icon: CATEGORY_ICON_OPTIONS[0],
  color: CATEGORY_COLOR_OPTIONS[0],
};

function toFormState(category: Category): FormState {
  return {
    title: category.title,
    description: category.description ?? "",
    icon: category.icon || CATEGORY_ICON_OPTIONS[0],
    color: (category.color as CategoryColor) || CATEGORY_COLOR_OPTIONS[0],
  };
}

export function CategoryDialog({
  open,
  onOpenChange,
  category,
}: CategoryDialogProps) {
  const isEdit = Boolean(category);
  const [form, setForm] = useState<FormState>(BLANK_FORM);

  useEffect(() => {
    if (!open) return;
    setForm(category ? toFormState(category) : BLANK_FORM);
  }, [open, category]);

  const [createCategory, { loading: creating }] = useMutation(CREATE_CATEGORY, {
    update(cache, result) {
      const created = (result.data as { createCategory?: Category })
        ?.createCategory;
      if (!created) return;
      cache.modify({
        fields: {
          listCategories(existing: readonly Reference[] = [], { toReference }) {
            const ref = toReference({
              __typename: "CategoryModel",
              id: created.id,
            });
            return ref ? [...existing, ref] : existing;
          },
        },
      });
    },
  });

  const [updateCategory, { loading: updating }] = useMutation(UPDATE_CATEGORY);

  const submitting = creating || updating;
  const canSubmit = !submitting && form.title.trim().length > 0;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;

    const description = form.description.trim();

    try {
      if (isEdit && category) {
        await updateCategory({
          variables: {
            data: {
              id: category.id,
              title: form.title.trim(),
              description: description || null,
              icon: form.icon,
              color: form.color,
            },
          },
        });
        toast.success("Categoria atualizada");
      } else {
        await createCategory({
          variables: {
            data: {
              title: form.title.trim(),
              description: description || null,
              icon: form.icon,
              color: form.color,
            },
          },
        });
        toast.success("Categoria criada");
      }
      onOpenChange(false);
    } catch {
      toast.error(
        isEdit
          ? "Não foi possível atualizar a categoria"
          : "Não foi possível criar a categoria",
      );
    }
  };

  const setField: SetFieldDispatcher<keyof FormState> = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Editar categoria" : "Nova categoria"}
          </DialogTitle>
          <DialogDescription>
            Organize suas transações com categorias
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <TitleInput title={form.title} setTitle={setField} />

          <DescriptionInput
            description={form.description}
            setDescription={setField}
          />

          <CategoryIconSelector selectedIcon={form.icon} setIcon={setField} />

          <CategoryColorSelector
            selectedColor={form.color}
            setColor={setField}
          />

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

const CategoryIconSelector = ({
  setIcon,
  selectedIcon,
}: {
  setIcon: SetFieldDispatcher<"icon">;
  selectedIcon: FormState["icon"];
}) => {
  return (
    <div className="space-y-2">
      <Label className="text-gray-800">Ícone</Label>
      <div className="grid grid-cols-8 gap-2">
        {CATEGORY_ICON_OPTIONS.map((iconName) => {
          const selected = selectedIcon === iconName;
          return (
            <Button
              variant="outline"
              type="button"
              key={iconName}
              onClick={() => setIcon("icon", iconName)}
              aria-pressed={selected}
              aria-label={iconName}
              className={cn(
                "flex aspect-square items-center justify-center rounded-md border transition-colors",
                selected
                  ? "border-brand-base bg-brand-base/10 text-brand-base"
                  : "border-input text-gray-500 hover:border-gray-300",
              )}
            >
              <CategoryIcon name={iconName} className="size-4" />
            </Button>
          );
        })}
      </div>
    </div>
  );
};

const CategoryColorSelector = ({
  selectedColor,
  setColor,
}: {
  selectedColor: FormState["color"];
  setColor: SetFieldDispatcher<"color">;
}) => {
  return (
    <div className="space-y-2">
      <Label className="text-gray-800">Cor</Label>
      <div className="flex flex-wrap justify-between gap-2">
        {CATEGORY_COLOR_OPTIONS.map((color) => {
          const selected = selectedColor === color;
          const palette = getCategoryColors(color);
          return (
            <button
              key={color}
              type="button"
              onClick={() => setColor("color", color)}
              aria-pressed={selected}
              aria-label={color}
              className={cn(
                "w-[50px] h-[30px] rounded-sm transition-all border-3 border-gray-100 shadow-sm hover:cursor-pointer",
                palette.bg,
                selected ? "ring-1 ring-gray-800" : "hover:scale-110",
              )}
            >
              <span
                className={cn(
                  "block size-full rounded-xs",
                  palette.color,
                  "bg-current",
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

const DescriptionInput = ({
  description,
  setDescription,
}: {
  description: FormState["description"];
  setDescription: SetFieldDispatcher<"description">;
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <Label htmlFor="cat-description" className="text-gray-800">
          Descrição
        </Label>
      </div>
      <Input
        id="cat-description"
        placeholder="Descrição da categoria"
        value={description}
        onChange={(event) => setDescription("description", event.target.value)}
        className="h-11 text-sm mb-1"
      />
      <span className="text-xs text-gray-400">Opcional</span>
    </div>
  );
};

const TitleInput = ({
  title,
  setTitle,
}: {
  title: FormState["title"];
  setTitle: SetFieldDispatcher<"title">;
}) => {
  return (
    <Field id="cat-title" label="Título">
      <Input
        id="cat-title"
        placeholder="Ex. Alimentação"
        value={title}
        onChange={(event) => setTitle("title", event.target.value)}
        required
        className="h-11 text-sm"
      />
    </Field>
  );
};
