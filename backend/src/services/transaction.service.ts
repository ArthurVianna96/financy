import { Prisma, TransactionType } from "../../prisma/generated/prisma/client";
import { prismaClient } from "../../prisma/prisma";
import {
  CreateTransactionInput,
  UpdateTransactionInput,
} from "../dtos/input/transaction.input";

export class TransactionService {
  async findByIdOrThrow(
    transactionId: string,
    userId: string,
  ): Promise<Boolean> {
    const existingTransaction = await prismaClient.transaction.findUnique({
      where: {
        id: transactionId,
        userId,
      },
    });

    if (!existingTransaction) throw new Error("Transação não encontrada");

    return true;
  }

  async create(data: CreateTransactionInput, userId: string) {
    return prismaClient.transaction.create({
      data: {
        description: data.description,
        date: new Date(data.date),
        amount: new Prisma.Decimal(data.amount),
        categoryId: data.categoryId,
        type: data.type as TransactionType,
        userId: userId,
      },
      include: {
        category: true,
      },
    });
  }

  async list(userId: string) {
    return prismaClient.transaction.findMany({
      where: { userId },
      include: { category: true },
    });
  }

  async update(data: UpdateTransactionInput, userId: string) {
    await this.findByIdOrThrow(data.id, userId);

    return prismaClient.transaction.update({
      where: { id: data.id },
      data: {
        description: data.description,
        amount: data.amount,
        type: data.type as TransactionType,
        date: data.date,
        categoryId: data.categoryId,
      },
      include: {
        category: true,
      },
    });
  }

  async delete(transactionId: string, userId: string) {
    await this.findByIdOrThrow(transactionId, userId);

    return prismaClient.transaction.delete({ where: { id: transactionId } });
  }

  async countTransactionsByCategory(categoryId: string, userId: string) {
    return prismaClient.transaction.count({ where: { userId, categoryId } });
  }
}
