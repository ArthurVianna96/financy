import { prismaClient } from "../../prisma/prisma";
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from "../dtos/input/category.input";

export class CategoryService {
  async findByIdOrThrow(categoryId: string): Promise<Boolean> {
    const existingCategory = await prismaClient.category.findUnique({
      where: {
        id: categoryId,
      },
    });

    if (!existingCategory) throw new Error("Categoria não encontrada");

    return true;
  }

  async create(data: CreateCategoryInput, userId: string) {
    const existingCategory = await prismaClient.category.findUnique({
      where: {
        userId_title: {
          title: data.title,
          userId,
        },
      },
    });

    if (existingCategory) throw new Error("Categoria já existe");

    return prismaClient.category.create({
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon,
        color: data.color,
        userId,
      },
    });
  }

  async list(userId: string) {
    return prismaClient.category.findMany({ where: { userId } });
  }

  async update(data: UpdateCategoryInput) {
    await this.findByIdOrThrow(data.id);

    return prismaClient.category.update({
      where: { id: data.id },
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon,
        color: data.color,
      },
    });
  }

  async delete(categoryId: string) {
    await this.findByIdOrThrow(categoryId);

    return prismaClient.category.delete({ where: { id: categoryId } });
  }
}
