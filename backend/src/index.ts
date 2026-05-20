import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import cors from "cors";
import express from "express";
import "reflect-metadata";
import { buildSchema } from "type-graphql";
import { buildContext } from "./graphql/context";
import { AuthResolver } from "./resolvers/auth.resolver";
import { CategoryResolver } from "./resolvers/category.resolver";
import { TransactionResolver } from "./resolvers/transaction.resolver";
import { UserResolver } from "./resolvers/user.resolver";

const PORT = process.env.PORT;

async function bootstrap() {
  const app = express();

  const schema = await buildSchema({
    resolvers: [
      AuthResolver,
      CategoryResolver,
      TransactionResolver,
      UserResolver,
    ],
    validate: false,
    emitSchemaFile: "./schema.graphql",
  });

  const server = new ApolloServer({
    schema,
  });

  await server.start();

  app.use(cors());

  app.use(
    "/graphql",
    express.json(),
    expressMiddleware(server, { context: buildContext }),
  );

  app.listen(
    {
      port: PORT,
    },
    () => {
      console.log(`Servidor iniciado em ${PORT}`);
    },
  );
}

bootstrap();
