import { Arg, Mutation, Query, Resolver, UseMiddleware } from "type-graphql";
import {
  LoginInput,
  RefreshTokenInput,
  RegisterInput,
} from "../dtos/input/auth.input";
import {
  LoginOutput,
  RefreshTokenOutput,
  RegisterOutput,
} from "../dtos/output/auth.output";
import { IsAuth } from "../middlewares/auth.middleware";
import { AuthService } from "../services/auth.service";

@Resolver()
export class AuthResolver {
  private authService = new AuthService();

  @Query(() => Boolean)
  @UseMiddleware(IsAuth)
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

  @Mutation(() => RefreshTokenOutput)
  async refreshToken(
    @Arg("data", () => RefreshTokenInput)
    data: RefreshTokenInput,
  ): Promise<RefreshTokenOutput> {
    return this.authService.refresh(data.refreshToken);
  }
}
