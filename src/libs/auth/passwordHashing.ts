import crypto from "crypto";

export type HashResult = { salt: string; hash: string; error: "" | string };

// 비밀번호 해시 생성 (단방향-SHA256, 100회, 32바이트)
export const makeHash = async (password: string): Promise<HashResult> => {
  try {
    const salt = crypto.randomBytes(16).toString("base64");
    const hashed = crypto.pbkdf2Sync(password, salt, 100, 32, "sha256").toString("base64");
    return { salt, hash: hashed, error: "" };
  } catch (e) {
    return { salt: "", hash: "", error: `비밀번호 생성 실패. error: ${e}` };
  }
};

// 비밀번호 해시 검증
export const verifyHash = async (salt: string, password: string): Promise<HashResult> => {
  try {
    const hashed = crypto.pbkdf2Sync(password, salt, 100, 32, "sha256").toString("base64");
    return { salt, hash: hashed, error: "" };
  } catch (e) {
    return { salt: "", hash: "", error: `비밀번호 검사 실패. error: ${e}` };
  }
};
