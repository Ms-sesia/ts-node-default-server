import { PrismaClient } from "@prisma/client";

const g = global as unknown as { prisma?: PrismaClient };

// 글로벌 캐시에서 하나만 사용. 없는 경우만 client 재생성
export const prisma = g.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") g.prisma = prisma;
