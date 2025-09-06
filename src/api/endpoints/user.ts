import { api } from "../client";

// 用户类型定义（可根据实际接口调整）
export interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

export const getUsers = () => api.get<User[]>("/users");
export const createUser = (data: Partial<User>) =>
  api.post<User>("/users", data);
export const updateUser = (id: string, data: Partial<User>) =>
  api.put<User>(`/users/${id}`, data);
export const deleteUser = (id: string) => api.delete(`/users/${id}`);
