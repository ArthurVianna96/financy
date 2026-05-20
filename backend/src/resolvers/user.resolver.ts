import { Arg, Mutation, Resolver, UseMiddleware } from "type-graphql";
import { User } from "../../prisma/generated/prisma/client";
import { UpdateUserInput } from "../dtos/input/user.input";
import { GqlUser } from "../graphql/decorators/user.decorator";
import { IsAuth } from "../middlewares/auth.middleware";
import { UserModel } from "../models/user.model";
import { UserService } from "../services/user.service";

@Resolver()
@UseMiddleware(IsAuth)
export class UserResolver {
  private userService = new UserService();

  @Mutation(() => UserModel)
  async updateUser(
    @Arg("data", () => UpdateUserInput)
    data: UpdateUserInput,
    @GqlUser() user: User,
  ): Promise<UserModel> {
    return this.userService.update(data, user.id);
  }
}
