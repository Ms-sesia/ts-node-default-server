import "dotenv/config";
import { VerifyOptions } from "jsonwebtoken";

type NodeEnv = "development" | "production";

// NodeEnv값 체크. 소문자만 허용
const parseNodeEnv = (): NodeEnv => {
  const envType = process.env.NODE_ENV?.toLowerCase().trim();
  return envType === "production" ? "production" : "development";
};
export const NODE_ENV: NodeEnv = parseNodeEnv();

const mustEnv = <envKey extends keyof NodeJS.ProcessEnv>(key: envKey): string => {
  const envVal = process.env[key];
  if (!envVal) throw new Error(`Missing env: ${key}`);
  return envVal;
};

export const env = {
  PORT: mustEnv(process.env.PORT), // 포트
  PROD_URL: mustEnv(process.env.PROD_URL), // production url
  DEV_URL: mustEnv(process.env.DEV_URL), // development url
  PROD_FILES_ROOT: mustEnv(process.env.PROD_FILES_ROOT), // production file 저장 root 경로
  DEV_FILES_ROOT: mustEnv(process.env.DEV_FILES_ROOT), // development file 저장 root 경로
  PROD_COOKIE_DOMAIN: mustEnv(process.env.PRO_COOKIE_DOMAIN), // production cookie domain
  DEV_COOKIE_DOMAIN: mustEnv(process.env.DEV_COOKIE_DOMAIN), // development cookie domain
  JWT_SECRET: mustEnv(process.env.JWT_SECRET), // jwt secret
  AES_KEY: mustEnv(process.env.AES_KEY), // aes 암호화 대칭키
  MAIL_ID: mustEnv(process.env.MAIL_ID), // 메일 필요할때만
  MAIL_PW: mustEnv(process.env.MAIL_PW),
  UPLOAD_POINT_EXAMPLE: mustEnv(process.env.UPLOAD_POINT_EXAMPLE), // 개별 업로드 파일 관리 포인트
};

export const isProd = NODE_ENV === "production"; // 개발/운영 환경
export const BASE_URL = isProd ? env.PROD_URL : env.DEV_URL; // 기본 url
export const FILES_ROOT = isProd ? env.PROD_FILES_ROOT : env.DEV_FILES_ROOT; // 파일 루트경로
export const COOKIE_DOMAIN = isProd ? env.PROD_COOKIE_DOMAIN : env.DEV_COOKIE_DOMAIN; // 쿠키 도메인

export const JWT_VERIFY_OPTS: VerifyOptions = { algorithms: ["HS256"] }; // jwt 암호화 알고리즘
