import crypto from "crypto";

const ENCRYPTION_KEY = process.env.AES_KEY ?? ""; // hex 32바이트(= 64 hex chars)
if (!ENCRYPTION_KEY) throw new Error("AES_KEY is required.");

const IV_LENGTH = 16; // AES block size

/**
 * 대칭 암호화 (AES-256-CBC)
 * @param plain 암호화 할 데이터
 * @returns
 */
export const encryptPrivData = (plain: string): string => {
  const iv = crypto.randomBytes(IV_LENGTH);
  const keyBuf = Buffer.from(ENCRYPTION_KEY, "hex");

  const cipher = crypto.createCipheriv("aes-256-cbc", keyBuf, iv);
  const encrypted = Buffer.concat([cipher.update(Buffer.from(plain, "utf8")), cipher.final()]);
  return `${iv.toString("hex")}:${encrypted.toString("hex")}`;
};
/**
 * 대칭 복호화
 * @param cipherText 복호화 할 데이터
 * @returns
 */
export const decryptPrivData = (cipherText: string): string => {
  const [ivHex, dataHex] = cipherText.split(":");
  if (!ivHex || !dataHex) throw new Error("Invalid cipher format");

  const iv = Buffer.from(ivHex, "hex");
  const keyBuf = Buffer.from(ENCRYPTION_KEY, "hex");

  const decipher = crypto.createDecipheriv("aes-256-cbc", keyBuf, iv);
  const decrypted = Buffer.concat([decipher.update(Buffer.from(dataHex, "hex")), decipher.final()]);
  return decrypted.toString("utf8");
};

/**
 * 32바이트 랜덤 키(hex) 생성. 대칭 암호화 키
 * @returns
 */
export const genEncKey = (): string => crypto.randomBytes(32).toString("hex");
