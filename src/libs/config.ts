import "dotenv/config";
import { VerifyOptions } from "jsonwebtoken";

type NodeEnv = "development" | "production";

// NodeEnv값 체크. 소문자만 허용
const parseNodeEnv = (): NodeEnv => {
  const v = process.env.NODE_ENV?.toLowerCase().trim();
  return v === "production" ? "production" : "development";
};

const NODE_ENV: NodeEnv = parseNodeEnv();

export const env = {
  NODE_ENV,
  PORT: parseInt(process.env.PORT ?? "4000", 10),
  PROD_URL: process.env.PROD_URL ?? "",
  DEV_URL: process.env.DEV_URL ?? "",
  PROD_FILES_ROOT: process.env.PROD_FILES_ROOT ?? "",
  DEV_FILES_ROOT: process.env.DEV_FILES_ROOT ?? "",
  JWT_SECRET: process.env.JWT_SECRET ?? "",
  MAIL_ID: process.env.MAIL_ID ?? "",
  MAIL_PW: process.env.MAIL_PW ?? "",
  PRO_COOKIE_DOMAIN: process.env.PRO_COOKIE_DOMAIN ?? "",
  DEV_COOKIE_DOMAIN: process.env.DEV_COOKIE_DOMAIN ?? "",
  AES_KEY: process.env.AES_KEY ?? "",
} as const;

export const isProd = env.NODE_ENV === "production";
export const isDev = env.NODE_ENV === "development";

export const BASE_URL = isProd ? env.PROD_URL : env.DEV_URL;
export const FILES_ROOT = isProd ? env.PROD_FILES_ROOT : env.DEV_FILES_ROOT;

export const JWT_VERIFY_OPTS: VerifyOptions = { algorithms: ["HS256"] };
