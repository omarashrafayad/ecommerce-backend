import { EnvironmentVariables } from './environment.interface.js';

export default () => ({
  app: {
    environment: process.env.NODE_ENV,
    port: Number(process.env.PORT ?? 3000),
  },

  database: {
    url: process.env.DATABASE_URL,
  },

  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
});