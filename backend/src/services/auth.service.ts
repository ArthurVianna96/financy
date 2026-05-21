import { User } from "../../prisma/generated/prisma/client";
import { prismaClient } from "../../prisma/prisma";
import { LoginInput, RegisterInput } from "../dtos/input/auth.input";
import { comparePassword, hashPassword } from "../utils/hash";
import { JwtPayload, signJwt, verifyJwt } from "../utils/jwt";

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

  async refresh(refreshToken: string) {
    let payload: JwtPayload;

    try {
      payload = verifyJwt(refreshToken);
    } catch (error) {
      throw new Error("Refresh token inválido ou expirado");
    }

    if (payload.type !== "refresh") {
      throw new Error("Token informado não é um refresh token");
    }

    const user = await prismaClient.user.findUnique({
      where: {
        id: payload.id,
      },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    return this.generateTokens(user);
  }

  generateTokens(user: User) {
    const token = signJwt(
      {
        id: user.id,
        email: user.email,
        type: "access",
      },
      "15m",
    );

    const refreshToken = signJwt(
      {
        id: user.id,
        email: user.email,
        type: "refresh",
      },
      "1d",
    );

    return { token, refreshToken, user };
  }
}
