import { ExpressContextFunctionArgument } from "@as-integrations/express5";
import { JwtPayload, verifyJwt } from "../../utils/jwt";

type ContextUserId = string | undefined;
type ContextToken = string | undefined;

export type GraphqlContext = {
  userId: ContextUserId;
  token: ContextToken;
  req: ExpressContextFunctionArgument["req"];
  res: ExpressContextFunctionArgument["res"];
};

export const buildContext = async ({
  req,
  res,
}: ExpressContextFunctionArgument): Promise<GraphqlContext> => {
  const authHeader = req.headers.authorization;
  let userId: ContextUserId;
  let token: ContextToken;

  if (authHeader?.startsWith("Bearer ")) {
    token = authHeader.substring("Bearer ".length);
    try {
      const payload = verifyJwt(token) as JwtPayload;

      if (payload.type === "access") {
        userId = payload.id;
      }
    } catch (error) {}
  }

  return { userId, token, req, res };
};
