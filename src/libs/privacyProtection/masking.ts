import crypto from "crypto";
/**
 * 이름 마스킹
 * @param name 마스킹 할 이름
 * @returns
 */
export const maskName = (name: string): string => {
  if (name.length < 3) return name.replace(/./g, "*");
  return name.slice(0, 1) + "*".repeat(name.length - 2) + name.slice(-1);
};

/**
 * 휴대폰 번호 마스킹
 * @param cellphone 마스킹 할 휴대폰 번호
 * @returns
 */
export const maskCellphone = (cellphone: string): string => cellphone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");

/**
 * 주민번호 마스킹
 * @param socialNumber 마스킹 할 주민번호
 * @returns
 */
export const maskSocialNumber = (socialNumber: string): string => "******-" + socialNumber.slice(-1);

/**
 * 이메일 마스킹
 * @param email 마스킹 할 이메일
 * @returns
 */
export const maskEmail = (email: string): string => {
  const [local, domain] = email.split("@");
  const ml = local.length;
  const md = domain.length;

  const maskedLocal = ml > 2 ? local[0] + "*".repeat(ml - 2) + local[ml - 1] : local;
  const maskedDomain = md > 2 ? domain[0] + "*".repeat(md - 2) + domain[md - 1] : domain;

  return `${maskedLocal}@${maskedDomain}`;
};

/**
 * 계정 마스킹
 * @param accountId 마스킹 할 계정
 * @returns
 */
export const maskAccountId = (accountId: string): string => {
  if (accountId.length < 5) return accountId;
  return accountId.slice(0, 2) + "*".repeat(accountId.length - 4) + accountId.slice(-2);
};

/**
 * 카드정보 마스킹(카드번호)
 * @param cardNum 마스킹 할 카드정보
 * @returns
 */
export const maskCardNum = (cardNum: string): string => {
  const start = cardNum.slice(0, 6);
  const end = cardNum.slice(12);
  return start + "XXXXXX" + end;
};

/**
 * 그 외 마스킹
 * @param value 마스킹 할 값
 * @returns
 */
export const maskOther = (value: string): string => "*".repeat(value.length);

/**
 * 문구 단방향 암호화
 * @param term 해싱 할 문구
 * @returns
 */
export const hashTerm = async (term: string): Promise<string> => crypto.createHash("sha256").update(term).digest("hex");
