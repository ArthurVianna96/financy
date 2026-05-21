import { Arg, Mutation, Query, Resolver, UseMiddleware } from "type-graphql";
import { User } from "../../prisma/generated/prisma/client";
import {
  CreateTransactionInput,
  UpdateTransactionInput,
} from "../dtos/input/transaction.input";
import { GqlUser } from "../graphql/decorators/user.decorator";
import { IsAuth } from "../middlewares/auth.middleware";
import { TransactionModel } from "../models/transaction.model";
import { TransactionService } from "../services/transaction.service";

@Resolver(() => TransactionModel)
@UseMiddleware(IsAuth)
export class TransactionResolver {
  private transactionService = new TransactionService();

  @Query(() => [TransactionModel])
  async listTransactions(@GqlUser() user: User): Promise<TransactionModel[]> {
    return this.transactionService.list(user.id);
  }

  @Mutation(() => TransactionModel)
  async createTransaction(
    @Arg("data", () => CreateTransactionInput)
    data: CreateTransactionInput,
    @GqlUser() user: User,
  ): Promise<TransactionModel> {
    return this.transactionService.create(data, user.id);
  }

  @Mutation(() => Boolean)
  async deleteTransaction(
    @Arg("id", () => String)
    id: string,
    @GqlUser() user: User,
  ): Promise<Boolean> {
    await this.transactionService.delete(id, user.id);
    return true;
  }

  @Mutation(() => TransactionModel)
  async updateTransaction(
    @Arg("data", () => UpdateTransactionInput)
    data: UpdateTransactionInput,
    @GqlUser() user: User,
  ): Promise<TransactionModel> {
    return this.transactionService.update(data, user.id);
  }
}
