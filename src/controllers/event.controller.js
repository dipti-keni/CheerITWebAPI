import prisma from "../prisma/client.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  createEventSchema,
  updateEventSchema,
} from "../validations/event.validation.js";

export const createEvent = asyncHandler(async (req, res) => {
  const { event_name } = req.body;

  // UNIQUE check
  const exists = await prisma.event.findFirst({
    where: { event_name },
  });

  if (exists) {
    return res.status(409).json({
      message: "Event name already exists",
    });
  }

  const { error, value } = createEventSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.message });
  }

  const event = await prisma.event.create({
    data: value,
  });

  res.status(201).json(event);
});

export const getAllEvents = asyncHandler(async (req, res) => {
  const events = await prisma.event.findMany();
  res.json(events);
});

export const getEventById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const event = await prisma.event.findUnique({
    where: { event_id: id },
  });

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  res.json(event);
});

export const updateEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const { error, value } = updateEventSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.message });
  }

  const event = await prisma.event.update({
    where: { event_id: id },
    data: value,
  });

  res.json(event);
});

export const deleteEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await prisma.event.delete({
    where: { event_id: id },
  });

  res.json({ message: "Event deleted successfully" });
});
