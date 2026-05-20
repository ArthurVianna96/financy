import { prismaClient } from "../../prisma/prisma";
import { UpdateUserInput } from "../dtos/input/user.input";

export class UserService {
  async update(data: UpdateUserInput, userId: string) {
    const existingUser = await prismaClient.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!existingUser) {
      throw new Error("Usuário não encontrado");
    }

    return prismaClient.user.update({
      where: { id: userId },
      data: { name: data.name },
    });
  }
}
