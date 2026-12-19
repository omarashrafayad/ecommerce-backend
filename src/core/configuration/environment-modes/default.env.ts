import { EnvironmentVariables } from '../environment.interface.js';

export const defaultEnvironment: Partial<EnvironmentVariables> = {
  PORT: 3000,
  JWT_EXPIRES_IN: '1d',
};