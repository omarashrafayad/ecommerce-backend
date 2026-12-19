import { EnvironmentVariables } from '../environment.interface.js';

export const developmentEnvironment: Partial<EnvironmentVariables> = {
  NODE_ENV: 'development',
  PORT: 3000,
};