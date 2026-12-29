import Joi from 'joi';

export const envSchemaValidation = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'staging', 'production')
    .default('development'),

  PORT: Joi.number().port().default(3000),

  DATABASE_URL: Joi.string().required(),

  JWT_SECRET: Joi.string().min(32).required(),

  JWT_EXPIRES_IN: Joi.string().default('1d'),
   FRONTEND_URL: Joi.string()
    .uri()
    .default('http://localhost:5173'),
});