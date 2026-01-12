import Joi from "joi";

export const createUser = Joi.object({
  user_name: Joi.string().min(3).max(150).required(),
  mobile_number: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .required()
    .messages({
      "string.pattern.base":
        "Mobile number must be a valid 10-digit Indian mobile number",
    }),
  email_address: Joi.string().email().required().messages({
    "string.email": "Please enter a valid email address",
  }),
  city: Joi.string().required(),
  country: Joi.string().required(),
});

export const updateUser = Joi.object({
  user_name: Joi.string().min(3).max(150).required(),
  mobile_number: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .required()
    .messages({
      "string.pattern.base":
        "Mobile number must be a valid 10-digit Indian mobile number",
    }),
  email_address: Joi.string().email().required().messages({
    "string.email": "Please enter a valid email address",
  }),
  city: Joi.string().required(),
  country: Joi.string().required(),
});
