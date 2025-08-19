// src/libs/upload/multer.ts
import multer from "multer";
import path from "path";
import type { Request, Response, NextFunction } from "express";
import { ensureDir, makeFileName } from "./fileUtils";
import { FILES_ROOT } from "../config";

declare module "express-serve-static-core" {
  interface Request {
    uploadPath: string;
  }
}

type FileUploadOpts = {
  maxFileSizeMB?: number; // per-file size MB
  maxFiles?: number; // request 전체 파일 최대 개수
  allowedMime?: string[]; // 허용 MIME (선택)
};

export const fileUpload = (opts: FileUploadOpts = {}) => {
  const storage = multer.diskStorage({
    destination(req: Request, _file, cb) {
      const dir = req.uploadPath;
      ensureDir(dir); // 업로드 경로 폴더 체크

      cb(null, dir);
    },
    filename(req, file, cb) {
      cb(null, makeFileName(file.originalname));
    },
  });

  const fileFilter: multer.Options["fileFilter"] = (req, file, cb) => {
    if (opts.allowedMime && !opts.allowedMime.includes(file.mimetype)) {
      return cb(new Error("Unsupported file type"));
    }
    cb(null, true);
  };

  const upload = multer({
    storage,
    fileFilter,
    limits: {
      fileSize: (opts?.maxFileSizeMB ?? 20) * 1024 * 1024,
      files: opts.maxFiles ?? 1,
    },
  });

  return {
    setDir: (inputPath: string) => (req: Request, res: Response, next: NextFunction) => {
      req.uploadPath = path.join(FILES_ROOT, inputPath);
      next();
    },
    single: upload.single("file"),
    multi: upload.array("files"),
  };

  // return {
  //   single: upload.single("file"),
  //   multi: upload.array("files"),
  // };
};
