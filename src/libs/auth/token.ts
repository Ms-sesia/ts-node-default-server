import jwt from "jsonwebtoken";
import type { Request } from "express";
import type { AuthPayload } from "../../types/auth";
import { JWT_VERIFY_OPTS } from "../config";

/**
 * 사용자 인증 검증 함수
 * @param payload 사용자 정보가 담긴 payload
 * @returns 인증 여부. true: 인증됨, false
 */
const isAuthPayload = (payload: unknown): payload is AuthPayload => {
  if (!payload || typeof payload !== "object") return false;
  const o = payload as any;
  // 필드 체크
  if (o.type === "user") {
    return typeof o.user_id === "number" && typeof o.iat === "number" && typeof o.exp === "number";
  }
  if (o.type === "admin") {
    return typeof o.admin_id === "number" && typeof o.iat === "number" && typeof o.exp === "number";
  }
  return false;
};

export const parseAccessToken = (req: Request): AuthPayload | null => {
  const tokenHeader = req.get("authorization");
  if (!tokenHeader) return null; // 헤더에 토큰이 없으면

  // 대소문자 무시 + 공백 1개 이상 허용: "Bearer    <token>" 도 통과
  const checkToken = /^bearer\s+(\S+)$/i.exec(tokenHeader.trim());
  if (!checkToken) return null;

  const token = tokenHeader[1];

  if (!token) return null; // 헤더에 scheme은 있지만 token이 없으면

  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) throw new Error("JWT_SECRET is required."); // JWT 비밀키는 필수

  try {
    const userPayload = jwt.verify(token, JWT_SECRET, JWT_VERIFY_OPTS);

    return isAuthPayload(userPayload) ? userPayload : null;
  } catch (e) {
    return null;
  }
};

type GenTokenResult = { accessToken: string; refreshToken: string };

/**
 * AccessToken, refreshToken 생성 함수
 * @param user 사용자 정보가 담긴 payload
 * @returns { accessToken, refreshToken }
 */
export const generateToken = (user: AuthPayload): GenTokenResult => {
  // 필수 env 보장(없으면 부팅 시 바로 실패)
  const JWT_SECRET = process.env.JWT_SECRET ?? "";
  if (!JWT_SECRET) throw new Error("JWT_SECRET is required.");

  const ALG: jwt.Algorithm = "HS256";

  // 역할에 따라 refresh 기간 분기
  const accessExp = "2h";
  const refreshExp = user.type === "user" ? "8h" : "24h";

  const accessToken = jwt.sign(user, JWT_SECRET, { algorithm: ALG, expiresIn: accessExp });
  const refreshToken = jwt.sign(user, JWT_SECRET, { algorithm: ALG, expiresIn: refreshExp });

  return { accessToken, refreshToken };
};
