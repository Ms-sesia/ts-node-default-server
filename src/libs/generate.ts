/**
 * 랜덤 코드 생성
 * @param {number} type 1: 숫자+문자 / 2: 숫자만
 * @param {number} length 코드 길이 (기본 6자리)
 * @returns {string} 랜덤 코드
 */
export const genRandomCode = (type: number, length: number): string => {
  const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const nums = "0123456789";

  const charset = type === 2 ? nums : chars;

  if (![1, 2].includes(type)) {
    throw new Error("genRandomCode error: type 선택이 안되어 있습니다.");
  }

  let result = "";
  for (let i = 0; i < length; i++) {
    const r = Math.floor(Math.random() * charset.length);
    result += charset[r];
  }

  return result;
};
