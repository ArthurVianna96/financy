import { GraphQLError } from "graphql";
import { MiddlewareFn } from "type-graphql";
import { GraphqlContext } from "../graphql/context";

export const IsAuth: MiddlewareFn<GraphqlContext> = async (
  { context },
  next,
) => {
  if (!context.userId) {
    throw new GraphQLError("Usuário não autenticado", {
      extensions: { code: "UNAUTHENTICATED" },
    });
  }

  return next();
};
