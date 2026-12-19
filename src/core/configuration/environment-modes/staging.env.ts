import { EnvironmentVariables } from '../environment.interface.js';

export const stagingEnvironment: Partial<EnvironmentVariables> = {
  NODE_ENV: 'staging',
  PORT: 3000,
};