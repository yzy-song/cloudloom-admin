import { api } from "../client";

export interface Role {
  id: string;
  name: string;
  permissions: string[];
}

// 获取角色列表
export const getRoles = () => api.get<Role[]>("/roles");

// 创建角色
export const createRole = (data: { name: string; permissions: string[] }) =>
  api.post<Role>("/roles", data);

// 修改角色
export const updateRole = (
  id: string,
  data: { name: string; permissions: string[] }
) => api.put<Role>(`/roles/${id}`, data);

// 删除角色
export const deleteRole = (id: string) => api.delete(`/roles/${id}`);
