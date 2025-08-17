// src/schema/schema.ts
import path from "path";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { mergeTypeDefs } from "@graphql-tools/merge";
import { loadFilesSync } from "@graphql-tools/load-files";

// 루트 SDL을 먼저 로드 (dev, prod 모두 고려)
const rootTypeDefs = loadFilesSync([
  path.join(process.cwd(), "src/api/graphql/root.graphql"), // dev
  path.join(__dirname, "../api/graphql/root.graphql"), // prod
]);

// 모듈 SDL 로드 (extend만 들어 있어야 함)
const moduleTypeDefs = loadFilesSync([
  path.join(process.cwd(), "src/api/graphql/modules/**/*.graphql"), // dev
  path.join(__dirname, "../api/graphql/modules/**/*.graphql"), // prod
]);

const typeDefs = mergeTypeDefs([rootTypeDefs, moduleTypeDefs]);

// 리졸버는 *.resolver.*만 로드 (default export 규약)
const resolversArray = loadFilesSync([
  path.join(process.cwd(), "src/api/graphql/modules/**/*.resolver.ts"), // dev
  path.join(__dirname, "../api/graphql/modules/**/*.resolver.js"), // prod
]);

// 병합
const resolvers = resolversArray.reduce((acc: Record<string, any>, cur: any) => {
  const r = cur.default || cur;
  for (const k of Object.keys(r)) {
    acc[k] = { ...(acc[k] || {}), ...r[k] };
  }
  return acc;
}, {});

export default makeExecutableSchema({ typeDefs, resolvers });
