import Joi from "joi";

export const createVenue = Joi.object({
  venue_name: Joi.string().min(3).max(255).required(),
  address: Joi.string().required(),
  city: Joi.string().required(),
  country: Joi.string().required(),
  //venue_id: Joi.string().uuid().required()
});

export const updateVenue = Joi.object({
  venue_name: Joi.string().min(3).max(255).required(),
  address: Joi.string().required(),
  city: Joi.string().required(),
  country: Joi.string().required(),
  //venue_id: Joi.string().uuid()
});
