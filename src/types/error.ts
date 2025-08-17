// 인증부 에러
export type AuthError =
  | "err_00" // 로그인 필요(유저/토큰 없음)
  | "err_02" // 유효하지 않은 토큰(만료 등)
  | "err_03" // refreshToken 무효/만료
  | "err_04"; // 중복 로그인(토큰 재사용/불일치)

// 사용자 페이지 에러
export type UserError = "err_10"; //
