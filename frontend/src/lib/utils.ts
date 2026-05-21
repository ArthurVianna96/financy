import { clsx, type ClassValue } from "clsx";
import { format, subMonths } from "date-fns";
import { ptBR } from "date-fns/locale";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getInitials(name: string | undefined): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  const firstName = parts[0];
  const lastName = parts.length > 1 ? parts[parts.length - 1] : null;
  const firstInitial = firstName[0] ?? "";
  const lastInitial = lastName ? lastName[0] : "";
  return (firstInitial + lastInitial).toUpperCase() || "?";
}

export function toPascalCase(string: string): string {
  return string
    .replace(/(?:^|[\s_-])(\w)/g, (_, char) => char.toUpperCase())
    .replace(/[\s_-]/g, "");
}

const CATEGORY_COLORS = {
  red: { bg: "bg-red-light", color: "text-red-base" },
  blue: { bg: "bg-blue-light", color: "text-blue-base" },
  green: { bg: "bg-green-light", color: "text-green-base" },
  yellow: { bg: "bg-yellow-light", color: "text-yellow-base" },
  orange: { bg: "bg-orange-light", color: "text-orange-base" },
  purple: { bg: "bg-purple-light", color: "text-purple-base" },
  pink: { bg: "bg-pink-light", color: "text-pink-base" },
} as const;

export type CategoryColor = keyof typeof CATEGORY_COLORS;

export const CATEGORY_ICON_OPTIONS = [
  "briefcase-business",
  "car-front",
  "heart-plus",
  "piggy-bank",
  "shopping-cart",
  "ticket",
  "tool-case",
  "utensils",
  "paw-print",
  "house",
  "gift",
  "dumbbell",
  "book-open",
  "baggage-claim",
  "mailbox",
  "receipt-text",
] as const;

export const CATEGORY_COLOR_OPTIONS: CategoryColor[] = [
  "green",
  "blue",
  "purple",
  "pink",
  "red",
  "orange",
  "yellow",
];

export function getCategoryColors(color: string) {
  return CATEGORY_COLORS[color as CategoryColor] ?? CATEGORY_COLORS.blue;
}

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatCurrency(value: number | string): string {
  const num = typeof value === "string" ? parseFloat(value) : value;
  return currencyFormatter.format(Number.isFinite(num) ? num : 0);
}

export function formatSignedCurrency(
  amount: string | number,
  type: "DEBIT" | "CREDIT",
): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  const value = Math.abs(Number.isFinite(num) ? num : 0);
  const sign = type === "CREDIT" ? "+" : "-";
  return `${sign} ${currencyFormatter.format(value)}`;
}

export function buildPeriodOptions() {
  const today = new Date();
  return Array.from({ length: 12 }).map((_, index) => {
    const date = subMonths(today, index);
    return {
      value: format(date, "yyyy-MM"),
      label: capitalize(format(date, "MMMM / yyyy", { locale: ptBR })),
    };
  });
}
