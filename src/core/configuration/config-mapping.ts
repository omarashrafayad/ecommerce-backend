
import type {
  EnvironmentMode,
  EnvironmentVariables,
} from './environment.interface.js';

import { defaultEnvironment } from './environment-modes/default.env.js';
import { developmentEnvironment } from './environment-modes/development.env.js';
import { stagingEnvironment } from './environment-modes/staging.env.js';
import { productionEnvironment } from './environment-modes/production.env.js';

const environmentMode = (
  process.env.NODE_ENV ?? 'development'
) as EnvironmentMode;

const environmentDefaults: Record<
  EnvironmentMode,
  Partial<EnvironmentVariables>
> = {
  development: developmentEnvironment,
  staging: stagingEnvironment,
  production: productionEnvironment,
};

const defaults: Partial<EnvironmentVariables> = {
  ...defaultEnvironment,
  ...environmentDefaults[environmentMode],
};

export default () => ({
  app: {
    environment:
      process.env.NODE_ENV ?? defaults.NODE_ENV ?? 'development',

    port: Number(
      process.env.PORT ?? defaults.PORT ?? 3000,
    ),

    frontendUrl:
      process.env.FRONTEND_URL ?? 'http://localhost:5173',
  },

  database: {
    url: process.env.DATABASE_URL,
  },

  jwt: {
    secret: process.env.JWT_SECRET,

    expiresIn:
      process.env.JWT_EXPIRES_IN ??
      defaults.JWT_EXPIRES_IN ??
      '1d',
  },
});
