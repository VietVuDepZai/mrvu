// src/api.ts
import { apiRequest } from "./queryClient";

async function safeFetch<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    credentials: "include",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status}: ${text || res.statusText}`);
  }

  const json = await res.json();
  return json;
}

export const api = {
  // Authentication
  login: (data: { username: string; password: string }) =>
    apiRequest("POST", "/api/auth/login", data),
  register: (data: any) => apiRequest("POST", "/api/auth/register", data),
  logout: () => apiRequest("POST", "/api/auth/logout", {}),

  // Stats
  getStats: () => safeFetch("/api/stats"),

  // Users
  getUsers: () => safeFetch("/api/users"),
  getUser: (id: string) => safeFetch(`/api/users/${id}`),
  createUser: (data: any) => apiRequest("POST", "/api/users", data),
  updateUser: (id: string, data: any) => apiRequest("PUT", `/api/users/${id}`, data),
  deleteUser: (id: string) => apiRequest("DELETE", `/api/users/${id}`),

  // Customers
  getCustomers: () => safeFetch("/api/customers"),
  getCustomer: (id: string) => safeFetch(`/api/customers/${id}`),
  createCustomer: (data: any) => apiRequest("POST", "/api/customers", data),
  updateCustomer: (id: string, data: any) => apiRequest("PUT", `/api/customers/${id}`, data),
  deleteCustomer: (id: string) => apiRequest("DELETE", `/api/customers/${id}`),

  // Orders
  getOrders: () => safeFetch("/api/orders"),
  getOrder: (id: string) => safeFetch(`/api/orders/${id}`),
  createOrder: (data: any) => apiRequest("POST", "/api/orders", data),
  updateOrder: (id: string, data: any) => apiRequest("PUT", `/api/orders/${id}`, data),
  deleteOrder: (id: string) => apiRequest("DELETE", `/api/orders/${id}`),

  // Regions
  getRegions: () => safeFetch("/api/regions"),
  createRegion: (data: any) => apiRequest("POST", "/api/regions", data),
  updateRegion: (id: string, data: any) => apiRequest("PUT", `/api/regions/${id}`, data),
  deleteRegion: (id: string) => apiRequest("DELETE", `/api/regions/${id}`),

  // Positions
  getPositions: () => safeFetch("/api/positions"),
  createPosition: (data: any) => apiRequest("POST", "/api/positions", data),
  updatePosition: (id: string, data: any) => apiRequest("PUT", `/api/positions/${id}`, data),
  deletePosition: (id: string) => apiRequest("DELETE", `/api/positions/${id}`),

  // Branches
  getBranches: () => safeFetch("/api/branches"),
  createBranch: (data: any) => apiRequest("POST", "/api/branches", data),
  updateBranch: (id: string, data: any) => apiRequest("PUT", `/api/branches/${id}`, data),
  deleteBranch: (id: string) => apiRequest("DELETE", `/api/branches/${id}`),

  // Work Types
  getWorkTypes: () => safeFetch("/api/work-types"),
  createWorkType: (data: any) => apiRequest("POST", "/api/work-types", data),
  updateWorkType: (id: string, data: any) => apiRequest("PUT", `/api/work-types/${id}`, data),
  deleteWorkType: (id: string) => apiRequest("DELETE", `/api/work-types/${id}`),

  // Assignments
  getAssignments: () => safeFetch("/api/assignments"),
  createAssignment: (data: any) => apiRequest("POST", "/api/assignments", data),
  updateAssignment: (id: string, data: any) => apiRequest("PUT", `/api/assignments/${id}`, data),
  deleteAssignment: (id: string) => apiRequest("DELETE", `/api/assignments/${id}`),
};
