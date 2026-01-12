import Joi from "joi";

export const createEventSchema = Joi.object({
  event_name: Joi.string().min(3).max(255).required(),
  event_code: Joi.string().min(3).max(50).required(),
  start_time: Joi.date().required(),
  end_time: Joi.date().greater(Joi.ref("start_time")).required(),
  status: Joi.string()
    .valid("scheduled", "live", "completed", "upcoming", "testing")
    .required(),
  venue_id: Joi.string().uuid().required(),
});

// exports.updateEventSchema = Joi.object({
//   event_name: Joi.string().min(3).max(100),
//   event_code: Joi.string(),
//   start_time: Joi.date(),
//   end_time: Joi.date(),
//   status: Joi.string().valid("ACTIVE", "INACTIVE"),
//   venue_id: Joi.string().uuid()
// });

export const updateEventSchema = Joi.object({
  event_name: Joi.string().min(3).max(255).required(),
  event_code: Joi.string().min(3).max(50).required(),
  start_time: Joi.date().required(),
  end_time: Joi.date().greater(Joi.ref("start_time")).required(),
  status: Joi.string()
    .valid("scheduled", "live", "completed", "upcoming", "testing")
    .required(),
  venue_id: Joi.string().uuid().required(),
});
