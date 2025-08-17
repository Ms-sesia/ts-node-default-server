import express from "express";
import http from "http";
import dotenv from "dotenv";
import { createApiRouter } from "./libs/route/api";
import cookieParser from "cookie-parser";
import { fileRouter } from "./libs/route/fileRouter";
dotenv.config();

(async () => {
  const app = express();
  const httpServer = http.createServer(app);

  app.use(cookieParser());
  const apiRouter = await createApiRouter(httpServer);
  app.use("/api", apiRouter);

  // const FILES_ROOT = path.resolve(process.cwd(), "files");
  app.use("/files", fileRouter);

  // 헬스체크
  app.get("/health", (_req, res) => res.status(200).send("ok"));

  const port = Number(process.env.PORT) || 4000;
  console.log("APOLLO introspection =", process.env.NODE_ENV !== "production");

  httpServer.listen(port, () => {
    console.log(`Server ready at http://localhost:${port}`);
  });
})();
