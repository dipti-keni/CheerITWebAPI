import express from "express";
import * as controller from "../controllers/user.controller.js";
import validate from "../middlewares/validate.js";
import { createUser, updateUser } from "../validations/user.validation.js";

const router = express.Router();

router.post("/", validate(createUser), controller.createUser);
router.get("/", controller.getUsers);
router.get("/:id", controller.getUserById);
router.put("/:id", validate(updateUser), controller.updateUser);
router.delete("/:id", controller.deleteUser);

export default router;
