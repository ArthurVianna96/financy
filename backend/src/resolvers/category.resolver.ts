import {
  Arg,
  FieldResolver,
  Mutation,
  Query,
  Resolver,
  Root,
  UseMiddleware,
} from "type-graphql";
import { User } from "../../prisma/generated/prisma/client";
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from "../dtos/input/category.input";
import { GqlUser } from "../graphql/decorators/user.decorator";
import { IsAuth } from "../middlewares/auth.middleware";
import { CategoryModel } from "../models/category.model";
import { CategoryService } from "../services/category.service";
import { TransactionService } from "../services/transaction.service";

@Resolver(() => CategoryModel)
@UseMiddleware(IsAuth)
export class CategoryResolver {
  private categoryService = new CategoryService();
  private transactionService = new TransactionService();

  @Query(() => [CategoryModel])
  async listCategories(@GqlUser() user: User): Promise<CategoryModel[]> {
    return this.categoryService.list(user.id);
  }

  @Mutation(() => CategoryModel)
  async createCategory(
    @Arg("data", () => CreateCategoryInput)
    data: CreateCategoryInput,
    @GqlUser() user: User,
  ): Promise<CategoryModel> {
    return this.categoryService.create(data, user.id);
  }

  @Mutation(() => Boolean)
  async deleteCategory(
    @Arg("id", () => String)
    id: string,
    @GqlUser() user: User,
  ): Promise<Boolean> {
    await this.categoryService.delete(id, user.id);
    return true;
  }

  @Mutation(() => CategoryModel)
  async updateCategory(
    @Arg("data", () => UpdateCategoryInput)
    data: UpdateCategoryInput,
    @GqlUser() user: User,
  ): Promise<CategoryModel> {
    return this.categoryService.update(data, user.id);
  }

  @FieldResolver(() => Number)
  async transactionsCount(
    @Root() category: CategoryModel,
    @GqlUser() user: User,
  ): Promise<Number> {
    const test = await this.transactionService.countTransactionsByCategory(
      category.id,
      user.id,
    );
    console.log(test);
    return this.transactionService.countTransactionsByCategory(
      category.id,
      user.id,
    );
  }
}
