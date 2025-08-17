import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { json } from "body-parser";
import type http from "http";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5"; // Express v5
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";

import { corsOptions } from "../corsOptions";
// import { graphqlUploadMiddleware } from "../upload/graphqlUpload"; // 네가 쓰는 업로드 미들웨어 래퍼로 변경
import schema from "@/schema/schema";
import { parseAccessToken } from "../auth/token";
import { AuthPayload } from "@/types/auth";

type GraphQLContext = {
  req: Request;
  res: Response;
  user: AuthPayload | null;
};

// graphql context. parseAccessToken으로 인증 필요시 사용
const buildContext = ({ req, res }: { req: Request; res: Response }): GraphQLContext => {
  return { req, res, user: parseAccessToken(req) };
};

export const createApiRouter = async (httpServer: http.Server) => {
  const router = express.Router();

  const server = new ApolloServer({
    schema,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
    introspection: process.env.NODE_ENV !== "production",
    formatError:
      process.env.NODE_ENV === "production"
        ? (err) => {
            // 상세 스택/경로 제거
            return { message: err.message, extensions: { code: err.extensions?.code } };
          }
        : undefined,
  });

  await server.start();

  // GraphQL
  router.use(
    "/graphql",
    cors(corsOptions),
    helmet({ contentSecurityPolicy: process.env.NODE_ENV === "production" }),
    // graphqlUploadMiddleware(), // ← 업로드 미들웨어는 json() BEFORE
    json({ limit: "10mb" }),
    expressMiddleware(server, {
      context: async ({ req, res }) => buildContext({ req, res }),
    })
  );

  return router;
};
