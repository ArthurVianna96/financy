import { Arg, Mutation, Query, Resolver } from "type-graphql";
import { LoginInput, RegisterInput } from "../dtos/input/auth.input";
import { LoginOutput, RegisterOutput } from "../dtos/output/auth.output";
import { AuthService } from "../services/auth.service";

@Resolver()
export class AuthResolver {
  private authService = new AuthService();

  @Query(() => Boolean)
  async test(): Promise<Boolean> {
    return true;
  }

  @Mutation(() => LoginOutput)
  async login(
    @Arg("data", () => LoginInput)
    data: LoginInput,
  ): Promise<LoginOutput> {
    return this.authService.login(data);
  }

  @Mutation(() => RegisterOutput)
  async register(
    @Arg("data", () => RegisterInput)
    data: RegisterInput,
  ): Promise<RegisterOutput> {
    return this.authService.register(data);
  }
}
