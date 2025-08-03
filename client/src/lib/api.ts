import { apiRequest } from "./queryClient";

export const api = {
  // Authentication
  login: (data: { username: string; password: string }) => 
    apiRequest("POST", "/api/auth/login", data),
  register: (data: any) => apiRequest("POST", "/api/auth/register", data),
  logout: () => apiRequest("POST", "/api/auth/logout", {}),

  // Stats
  getStats: () => fetch("/api/stats").then(res => res.json()),

  // Users
  getUsers: () => fetch("/api/users").then(res => res.json()),
  getUser: (id: string) => fetch(`/api/users/${id}`).then(res => res.json()),
  createUser: (data: any) => apiRequest("POST", "/api/users", data),
  updateUser: (id: string, data: any) => apiRequest("PUT", `/api/users/${id}`, data),
  deleteUser: (id: string) => apiRequest("DELETE", `/api/users/${id}`),

  // Customers
  getCustomers: () => fetch("/api/customers").then(res => res.json()),
  getCustomer: (id: string) => fetch(`/api/customers/${id}`).then(res => res.json()),
  createCustomer: (data: any) => apiRequest("POST", "/api/customers", data),
  updateCustomer: (id: string, data: any) => apiRequest("PUT", `/api/customers/${id}`, data),
  deleteCustomer: (id: string) => apiRequest("DELETE", `/api/customers/${id}`),

  // Orders
  getOrders: () => fetch("/api/orders").then(res => res.json()),
  getOrder: (id: string) => fetch(`/api/orders/${id}`).then(res => res.json()),
  createOrder: (data: any) => apiRequest("POST", "/api/orders", data),
  updateOrder: (id: string, data: any) => apiRequest("PUT", `/api/orders/${id}`, data),
  deleteOrder: (id: string) => apiRequest("DELETE", `/api/orders/${id}`),

  // Regions
  getRegions: () => fetch("/api/regions").then(res => res.json()),
  createRegion: (data: any) => apiRequest("POST", "/api/regions", data),
  updateRegion: (id: string, data: any) => apiRequest("PUT", `/api/regions/${id}`, data),
  deleteRegion: (id: string) => apiRequest("DELETE", `/api/regions/${id}`),

  // Positions
  getPositions: () => fetch("/api/positions").then(res => res.json()),
  createPosition: (data: any) => apiRequest("POST", "/api/positions", data),
  updatePosition: (id: string, data: any) => apiRequest("PUT", `/api/positions/${id}`, data),
  deletePosition: (id: string) => apiRequest("DELETE", `/api/positions/${id}`),

  // Branches
  getBranches: () => fetch("/api/branches").then(res => res.json()),
  createBranch: (data: any) => apiRequest("POST", "/api/branches", data),
  updateBranch: (id: string, data: any) => apiRequest("PUT", `/api/branches/${id}`, data),
  deleteBranch: (id: string) => apiRequest("DELETE", `/api/branches/${id}`),

  // Work Types
  getWorkTypes: () => fetch("/api/work-types").then(res => res.json()),
  createWorkType: (data: any) => apiRequest("POST", "/api/work-types", data),
  updateWorkType: (id: string, data: any) => apiRequest("PUT", `/api/work-types/${id}`, data),
  deleteWorkType: (id: string) => apiRequest("DELETE", `/api/work-types/${id}`),

  // Assignments
  getAssignments: () => fetch("/api/assignments").then(res => res.json()),
  createAssignment: (data: any) => apiRequest("POST", "/api/assignments", data),
  updateAssignment: (id: string, data: any) => apiRequest("PUT", `/api/assignments/${id}`, data),
  deleteAssignment: (id: string) => apiRequest("DELETE", `/api/assignments/${id}`),
};
