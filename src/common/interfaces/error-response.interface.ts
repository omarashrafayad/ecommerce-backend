
export interface ErrorResponse {
  statusCode: number;
  message: string | string[];
  errorCode?: string;
  details?: unknown;
  timestamp: string;
  path: string;
}
