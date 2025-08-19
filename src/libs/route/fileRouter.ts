import express from "express";
import { fileUpload } from "../upload/fileUpload";
import fs from "fs";
import { env } from "process";
import type { Request, Response, NextFunction } from "express";

export const fileRouter = express.Router();

const upload = fileUpload({
  maxFileSizeMB: 10,
  maxFiles: 1,
  allowedMime: [], // 허용하는 확장자. 빈배열은 모두 통과
});

// 라우트 앞단에서 보장해주는 미들웨어
const setUploadPath = (point: string) => (req: Request, res: Response, next: NextFunction) => {
  req.uploadPath = point; // 여기서 반드시 string을 넣음
  next();
};

fileRouter.post(
  "/upload",
  setUploadPath(env.UPLOAD_POINT_EXAMPLE),
  upload.setDir(env.UPLOAD_POINT_EXAMPLE),
  upload.single,
  (req, res) => {
    const file = req.file as Express.Multer.File;
    if (!file) return res.status(400).json({ status: false, message: "file required." });

    const size = fs.statSync(file.path).size;

    return res.json({ status: true, filename: file.filename, mimetype: file.mimetype, size });
  }
);

fileRouter.post("/multiUpload", upload.setDir(env.UPLOAD_POINT_EXAMPLE), upload.multi, (req, res) => {
  const files = (req.files as Express.Multer.File[]).map((file) => {
    const size = fs.statSync(file.path).size;
    return { filename: file.filename, mimetype: file.mimetype, size };
  });

  return res.json({ status: true, files });
});

// fileRouter.post("/delete", express.static(path.join(FILES_ROOT, "excel/magazine")));

// fileRouter.use("/default", express.static(path.join(__dirname, "../../../files/", process.env.DEFAULT_STORAGE)));
