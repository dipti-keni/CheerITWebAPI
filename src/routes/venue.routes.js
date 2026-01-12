import express from "express";
import * as controller from "../controllers/venue.controller.js";
import validate from "../middlewares/validate.js";
import { createVenue, updateVenue } from "../validations/venue.validation.js";

const router = express.Router();

router.post("/", validate(createVenue), controller.createVenue);
router.get("/", controller.getVenues);
router.get("/:id", controller.getVenueById);
router.put("/:id", validate(updateVenue), controller.updateVenue);
router.delete("/:id", controller.deleteVenue);

export default router;
