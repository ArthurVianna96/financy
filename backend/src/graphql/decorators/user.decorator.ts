import { createParameterDecorator, ResolverData } from "type-graphql";
import { User } from "../../../prisma/generated/prisma/client";
import { prismaClient } from "../../../prisma/prisma";
import { GraphqlContext } from "../context";

export const GqlUser = () => {
  return createParameterDecorator(
    async ({ context }: ResolverData<GraphqlContext>): Promise<User | null> => {
      if (!context || !context.userId) return null;
      try {
        const user = await prismaClient.user.findUnique({
          where: {
            id: context.userId,
          },
        });

        if (!user) throw new Error("Usuário não encontrado");

        return user;
      } catch (error) {
        console.log("Error ao instanciar o GqlUser");
      }
    },
  );
};
