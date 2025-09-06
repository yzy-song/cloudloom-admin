import { api } from "../client";

export interface Permission {
  id: number;
  name: string;
  description?: string;
}

export const getPermissions = () => api.get<Permission[]>("/permissions");
