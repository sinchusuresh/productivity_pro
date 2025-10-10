import api from './api';

export interface Expense {
  _id: string;
  user: string;
  title: string;
  amount: number;
  category: 'food' | 'transport' | 'entertainment' | 'utilities' | 'healthcare' | 'education' | 'shopping' | 'others';
  description?: string;
  date: string;
  paymentMethod: 'cash' | 'card' | 'upi' | 'bank-transfer' | 'other';
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseStats {
  totalExpenses: number;
  totalAmount: number;
  categoryBreakdown: {
    _id: string;
    total: number;
    count: number;
  }[];
}

export interface CreateExpenseData {
  title: string;
  amount: number;
  category: 'food' | 'transport' | 'entertainment' | 'utilities' | 'healthcare' | 'education' | 'shopping' | 'others';
  description?: string;
  date?: string;
  paymentMethod: 'cash' | 'card' | 'upi' | 'bank-transfer' | 'other';
}

const expenseService = {
  async getExpenses(): Promise<Expense[]> {
    const response = await api.get<Expense[]>('/expenses');
    return response.data;
  },

  async getExpenseById(id: string): Promise<Expense> {
    const response = await api.get<Expense>(`/expenses/${id}`);
    return response.data;
  },

  async createExpense(data: CreateExpenseData): Promise<Expense> {
    const response = await api.post<Expense>('/expenses', data);
    return response.data;
  },

  async updateExpense(id: string, data: Partial<CreateExpenseData>): Promise<Expense> {
    const response = await api.put<Expense>(`/expenses/${id}`, data);
    return response.data;
  },

  async deleteExpense(id: string): Promise<void> {
    await api.delete(`/expenses/${id}`);
  },

  async getExpenseStats(): Promise<ExpenseStats> {
    const response = await api.get<ExpenseStats>('/expenses/stats');
    return response.data;
  },
};

export default expenseService;

