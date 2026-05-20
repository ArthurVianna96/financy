export interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface UpdateUserInput {
  name: string;
}

export interface Category {
  id: string;
  title: string;
  icon: string;
  color: string;
  description?: string | null;
  transactionsCount?: number;
}

export type TransactionType = "DEBIT" | "CREDIT";

export interface Transaction {
  id: string;
  type: TransactionType;
  description: string;
  amount: string;
  date: string;
  categoryId: string;
  category?: Category | null;
  createdAt: string;
  updatedAt: string;
}
