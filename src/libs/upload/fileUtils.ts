// src/libs/upload/fileUtils.ts
import fs from "fs";
import path from "path";

import { v4 as uuidv4 } from "uuid";
import { FILES_ROOT } from "../config";

export const UPLOAD_ROOT = FILES_ROOT || path.join(process.cwd(), "files", "uploads");

/**
 * 파일 업로드 경로 체크. 없으면 하위폴더까지 생성
 * @param uploadFilePath 업로드 할 경로
 */
export const ensureDir = (uploadFilePath: string) => {
  if (!fs.existsSync(uploadFilePath)) fs.mkdirSync(uploadFilePath, { recursive: true });
};

/**
 * url 인식에 문제 없도록 파일명 변경
 * @param orgFileName 원본 파일명
 * @returns
 */
export const makeFileName = (orgFileName: string) => {
  const { name, ext } = path.parse(orgFileName);

  return `${uuidv4()}${ext}`;
};

/**
 * 파일 삭제. 데이터 삭제 혹은 수정에서 사용
 * @param deleteFilePath 삭제 할 파일 경로
 */
export const deleteIfExists = (deleteFilePath: string) => {
  if (fs.existsSync(deleteFilePath)) fs.unlinkSync(deleteFilePath);
};

export type UploadProfileKey = "IMAGE" | "VIDEO" | "DOC";

export const IMAGE_EXT = ["jpg", "jpeg", "png", "gif", "webp"];
export const IMAGE_MIME = ["image/jpeg", "image/png", "image/gif", "image/webp"];

export const VIDEO_EXT = ["mp4", "mov", "webm"];
export const VIDEO_MIME = ["video/mp4", "video/quicktime", "video/webm"];

export const DOC_EXT = ["pdf", "xlsx", "xls", "csv"];
export const DOC_MIME = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "text/csv",
];
