import prisma from "../prisma/client.js";

export const createVenue = async (req, res) => {
  const { venue_name } = req.body;

  // UNIQUE check
  const exists = await prisma.venue.findFirst({
    where: {
      venue_name,
    },
  });

  if (exists) {
    return res.status(409).json({
      message: "Venue name already exists",
    });
  }

  const venue = await prisma.venue.create({
    data: req.body,
  });

  res.status(201).json(venue);
};

export const getVenues = async (req, res) => {
  const venues = await prisma.venue.findMany();
  res.json(venues);
};

export const getVenueById = async (req, res) => {
  const venue = await prisma.venue.findUnique({
    where: { venue_id: req.params.id },
  });

  if (!venue) {
    return res.status(404).json({ message: "Venue not found" });
  }

  res.json(venue);
};

export const updateVenue = async (req, res) => {
  const venue = await prisma.venue.update({
    where: { venue_id: req.params.id },
    data: req.body,
  });

  res.json(venue);
};

export const deleteVenue = async (req, res) => {
  await prisma.venue.delete({
    where: { venue_id: req.params.id },
  });

  res.json({ message: "Venue deleted" });
};
