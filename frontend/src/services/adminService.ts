import api from './api';
import { User } from './authService';

export interface DashboardStats {
  totalUsers: number;
  totalTasks: number;
  totalExpenses: number;
  totalExpenseAmount: number;
  usersByRole: {
    _id: string;
    count: number;
  }[];
}

const adminService = {
  async getAllUsers(): Promise<User[]> {
    const response = await api.get<User[]>('/admin/users');
    return response.data;
  },

  async getUserById(id: string): Promise<User> {
    const response = await api.get<User>(`/admin/users/${id}`);
    return response.data;
  },

  async updateUser(id: string, data: Partial<User>): Promise<User> {
    const response = await api.put<User>(`/admin/users/${id}`, data);
    return response.data;
  },

  async deleteUser(id: string): Promise<void> {
    await api.delete(`/admin/users/${id}`);
  },

  async getDashboardStats(): Promise<DashboardStats> {
    const response = await api.get<DashboardStats>('/admin/stats');
    return response.data;
  },
};

export default adminService;

