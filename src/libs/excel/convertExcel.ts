import XLSX, { type Sheet2JSONOpts } from "xlsx";

// 옵션 예시
// const rows = getExcelData<UserRow>(dir, "users.xlsx", {
//   range: 1,          // 2번째 줄부터 데이터
//   defval: null,      // 빈 셀은 null로 채움(키 보장)
//   raw: false,        // 포맷 적용(문자열)로 읽되,
//   cellDates: true,   // 날짜 셀은 Date로
//   // header: ["user_id","name","birth","active"], // 헤더를 직접 지정할 수도 있음
// });

// header가 키인 ‘객체 배열’로 받을 때 (기본)
export function getExcelData<T extends Record<string, unknown> = Record<string, unknown>>(
  excelPath: string,
  fileName: string,
  opts: Sheet2JSONOpts = {}
): T[] {
  const wb = XLSX.readFile(`${excelPath}/${fileName}`);
  const ws = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json<T>(ws, opts);
}

