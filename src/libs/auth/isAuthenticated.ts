// src/libs/auth/isAuthenticated.ts
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { AuthPayload } from "@/types/auth";
import type { AuthError } from "@/types/error";
import { prisma } from "../prisma/client";

const { JWT_SECRET = "", USER_COOKIE_NAME = "fbz_RT", ADMIN_COOKIE_NAME = "fbz_ART" } = process.env;

const VERIFY_OPTS: jwt.VerifyOptions = { algorithms: ["HS256"] };

type Result = { status: true; user: AuthPayload } | { status: false; errorCode: AuthError };

export const isAuthenticated = async (req: Request, res: Response): Promise<Result> => {
  const user = req.user ?? null;
  const userRefToken = req.cookies?.[USER_COOKIE_NAME] as string | undefined;
  const adminRefToken = req.cookies?.[ADMIN_COOKIE_NAME] as string | undefined;

  // 사용자 정보나 리프레시 토큰이 전혀 없으면
  if (!user || (!userRefToken && !adminRefToken)) {
    return { status: false, errorCode: "err_00" };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (user.exp && user.exp < nowSec) {
    // accessToken 만료 → 갱신 유도
    return { status: false, errorCode: "err_02" };
  }

  if (user.type === "user") {
    if (!userRefToken) return { status: false, errorCode: "err_00" };

    // DB에서 현재 사용자 조회 (camelCase 가정)
    const loginUser = await prisma.user.findUnique({ where: { userId: user.userId } });
    if (!loginUser) return { status: false, errorCode: "err_00" };

    // 저장된 refresh 토큰과 비교 (권장: 해시 저장/비교)
    if (loginUser.userRefreshToken !== userRefToken) {
      res.clearCookie(USER_COOKIE_NAME);
      return { status: false, errorCode: "err_04" }; // 중복 로그인 / 재사용
    }

    // refreshToken 만료 검증
    try {
      const decoded = jwt.verify(userRefToken, JWT_SECRET, VERIFY_OPTS) as { exp?: number };
      if (decoded.exp && decoded.exp < nowSec) {
        res.clearCookie(USER_COOKIE_NAME);
        await prisma.user.update({
          where: { userId: user.userId },
          data: { userRefreshToken: "" },
        });
        return { status: false, errorCode: "err_03" };
      }
    } catch {
      res.clearCookie(USER_COOKIE_NAME);
      await prisma.user.update({
        where: { userId: user.userId },
        data: { userRefreshToken: "" },
      });
      return { status: false, errorCode: "err_03" };
    }
  } else {
    // admin
    if (!adminRefToken) return { status: false, errorCode: "err_00" };

    try {
      const decoded = jwt.verify(adminRefToken, JWT_SECRET, VERIFY_OPTS) as { exp?: number };
      if (decoded.exp && decoded.exp < nowSec) {
        await prisma.adminRefreshToken.updateMany({
          where: { adminId: user.adminId, artRefreshToken: adminRefToken },
          data: { artRefreshToken: "" },
        });
        res.clearCookie(ADMIN_COOKIE_NAME);
        return { status: false, errorCode: "err_03" };
      }
    } catch {
      await prisma.adminRefreshToken.updateMany({
        where: { adminId: user.adminId, artRefreshToken: adminRefToken },
        data: { artRefreshToken: "" },
      });
      res.clearCookie(ADMIN_COOKIE_NAME);
      return { status: false, errorCode: "err_03" };
    }

    const ref = await prisma.adminRefreshToken.findFirst({
      where: { artRefreshToken: adminRefToken },
      select: { artRefreshToken: true },
    });
    if (!ref) {
      res.clearCookie(ADMIN_COOKIE_NAME);
      return { status: false, errorCode: "err_03" };
    }
  }

  return { status: true, user };
};
