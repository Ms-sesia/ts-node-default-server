import express from "express";
import path from "path";
import { FILES_ROOT } from "../config";

export const fileRouter = express.Router();

// 폴더별 파일 경로
fileRouter.use("/excel/magazine", express.static(path.join(FILES_ROOT, "excel/magazine")));
