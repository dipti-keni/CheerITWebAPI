// const express = require("express");
// const { upload } = require("../middlewares/upload.middleware");
// const controller = require("../controllers/submission.controller");

// const router = express.Router();

// router.post("/", upload.single("file"), controller.createSubmission);
// router.get("/:id/download", controller.downloadSubmissionFile);

// router.get("/", controller.getSubmissions);
// router.get("/:id", controller.getSubmissionById);
// router.delete("/:id", controller.deleteSubmission);

// module.exports = router;

import express from "express";
import { upload } from "../middlewares/upload.middleware.js";
import { multerErrorHandler } from "../middlewares/multerErrorHandler.js";
import * as controller from "../controllers/submission.controller.js";

const router = express.Router();

// router.post(
//   "/submit",
//   upload.single("file"),
//   multerErrorHandler,
//   controller.submitMedia
// );

router.post(
  "/validatefile",
  upload.single("file"),
  multerErrorHandler,
  controller.submitMedia
);
router.post(
  "/",
  upload.single("file"),
  multerErrorHandler,
  controller.createSubmission
);

// router.post(
//   "/",
//   (req, res, next) => {
//     console.log("➡️ Route hit");
//     next();
//   },
//   upload.single("file"),
//   (req, res, next) => {
//     console.log("📦 Multer file:", req.file);
//     next();
//   },
//   controller.createSubmission
// );

// router.post("/", upload.single("file"), (req, res) => {
//   return res.json({
//     file: req.file,
//     body: req.body,
//   });
// });

// router.post(
//   "/",
//   upload.single("file"),
//   (req, res, next) => {
//     console.log("FILE:", req.file);
//     next();
//   },
//   controller.createSubmission
// );
router.get("/:id/download", controller.downloadSubmissionFile);
router.get("/", controller.getSubmissions);
router.get("/:id", controller.getSubmissionById);
router.delete("/:id", controller.deleteSubmission);

export default router;
