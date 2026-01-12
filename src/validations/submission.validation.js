import Joi from "joi";

export const create = Joi.object({
  cheer_type: Joi.string().required(),

  media_url: Joi.string().uri().required(),
  media_name: Joi.string().required(),
  media_size: Joi.number().positive().required(),

  duration_seconds: Joi.number().integer().min(1).required(),

  submission_language: Joi.string().required(),

  status: Joi.string().valid("PENDING", "APPROVED", "REJECTED").required(),

  consent_given: Joi.boolean().required(),

  event_id: Joi.string().uuid().required(),
  user_id: Joi.string().uuid().required(),
});

export const update = Joi.object({
  cheer_type: Joi.string(),

  media_url: Joi.string().uri(),
  media_name: Joi.string(),
  media_size: Joi.number().positive(),

  duration_seconds: Joi.number().integer().min(1),

  submission_language: Joi.string(),

  status: Joi.string().valid("PENDING", "APPROVED", "REJECTED"),

  consent_given: Joi.boolean(),

  event_id: Joi.string().uuid(),
  user_id: Joi.string().uuid(),
});
