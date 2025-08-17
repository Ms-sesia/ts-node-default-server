import type { Request, Response } from "express";

export type AppUser = {
  id: number;
  role: "ADMIN" | "USER";
  email?: string;
} | null;

export interface GqlContext {
  req: Request;
  res: Response;
  user: AppUser;
}
