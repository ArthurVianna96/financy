import { User } from "../../prisma/generated/prisma/client";
import { prismaClient } from "../../prisma/prisma";
import { LoginInput, RegisterInput } from "../dtos/input/auth.input";
import { comparePassword, hashPassword } from "../utils/hash";
import { signJwt } from "../utils/jwt";

export class AuthService {
  async register(data: RegisterInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingUser) {
      throw new Error("Email já cadastrado");
    }

    const hash = await hashPassword(data.password);

    const user = await prismaClient.user.create({
      data: {
        email: data.email,
        name: data.name,
        password: hash,
      },
    });

    return this.generateTokens(user);
  }

  async login(data: LoginInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!existingUser) {
      throw new Error("Usuário não encontrado");
    }

    const compareResult = await comparePassword(
      data.password,
      existingUser.password,
    );

    if (!compareResult) {
      throw new Error("Senha incorreta");
    }

    return this.generateTokens(existingUser);
  }

  generateTokens(user: User) {
    const token = signJwt(
      {
        id: user.id,
        email: user.email,
      },
      "15m",
    );

    const refreshToken = signJwt(
      {
        id: user.id,
        email: user.email,
      },
      "1d",
    );

    return { token, refreshToken, user };
  }
}
