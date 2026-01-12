const express = require("express");
const { upload } = require("../middlewares/upload.middleware");
const controller = require("../controllers/submissionUpload.controller");

const router = express.Router();

router.post(
  "/upload",
  upload.single("file"), // 🔥 file field name
  controller.uploadSubmission
);

module.exports = router;
