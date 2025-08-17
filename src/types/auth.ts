export type Role = "user" | "admin";

export type UserJwt = {
  type: "user"; // user, admin Type
  userId: number; // userId, adminId
  iat: number; // issued at (sec)
  exp: number; // expires at (sec)
};

export type AdminJwt = {
  type: "admin";
  adminId: number;
  iat: number;
  exp: number;
};

export type AuthPayload = UserJwt | AdminJwt;
