import { api } from "../client";

// **【修正1】** 与后端的 Product 实体类完全匹配
export interface Product {
  id: number;
  title: string;
  description?: string;
  dynasty: string;
  dynastyLabel: string;
  price: number;
  stockQuantity: number; // 后端是 camelCase
  material?: string;
  images: string[];
  tags: string[];
  sizeOptions: any[];
  details: any[];
  careInstructions?: string;
  gender: string;
  reviews: number;
  isActive: boolean;
  createdAt: string; // Date 会被序列化为 string
  updatedAt: string;
  subcategoryId: number; // 后端是 camelCase
}

export interface PaginatedProducts {
  data: Product[];
  total: number;
  page: number;
  limit: number;
}

export const getProducts = (params?: { page?: number; limit?: number }) =>
  api.get<PaginatedProducts>("/products", params);

export const createProduct = (data: Partial<Product>) =>
  api.post<Product>("/products", data);

export const updateProduct = (id: number, data: Partial<Product>) =>
  api.patch<Product>(`/products/${id}`, data);

export const deleteProduct = (id: number) => api.delete(`/products/${id}`);
