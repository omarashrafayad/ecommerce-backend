import { Role } from '../enums/role.enum.js';

export interface AuthenticatedUser {
  id: string;
  email: string;
  role: Role;
}