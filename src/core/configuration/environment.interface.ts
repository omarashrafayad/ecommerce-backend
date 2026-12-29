export type EnvironmentMode =
  | 'development'
  | 'staging'
  | 'production';

export interface EnvironmentVariables {
  NODE_ENV: EnvironmentMode;
  PORT: number;
  DATABASE_URL: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  FRONTEND_URL: string;
}