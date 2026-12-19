import { EnvironmentVariables } from '../environment.interface.js';

export const productionEnvironment: Partial<EnvironmentVariables> = {
  NODE_ENV: 'production',
  PORT: 3000,
};