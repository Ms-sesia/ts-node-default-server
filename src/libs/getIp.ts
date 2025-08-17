import type { Request } from "express";

export const getIp = (req: Request): string => {
  const xf = req.headers["x-forwarded-for"];
  const firstForwarded = Array.isArray(xf) ? xf[0] : typeof xf === "string" ? xf.split(",")[0] : undefined;

  return firstForwarded?.trim() || "localhost";
};
