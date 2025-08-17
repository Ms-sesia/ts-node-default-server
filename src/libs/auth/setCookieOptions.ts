import type { CookieOptions } from "express-serve-static-core";

export const setCookieOptions = (maxAge: number): CookieOptions => {
  const cookieOptions: CookieOptions = {
    httpOnly: true,
    // secure: true, // 운영에서만 true로 바꾸려면 분기 추가
    // sameSite: "none", // 크로스-사이트 쿠키 필요 시
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge,
  };

  const env = process.env.NODE_ENV;
  const prodDomain = process.env.PRO_COOKIE_DOMAIN;
  const devDomain = process.env.DEV_COOKIE_DOMAIN;

  cookieOptions.domain = env === "production" ? prodDomain : devDomain;

  return cookieOptions;
};
