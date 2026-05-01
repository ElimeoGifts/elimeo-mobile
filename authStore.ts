import { create } from 'zustand';
import { db } from '../db/database';

interface User {
  id: number;
  openId: string;
  name: string | null;
  email: string | null;
  role: 'admin' | 'user';
  createdAt: number;
}

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  loginAsAdmin: (adminId: string, password: string) => Promise<void>;
  loginAsEmployee: (employeeId: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  createEmployee: (adminId: number, employeeId: string, password: string, name: string) => Promise<void>;
  initializeAdmin: (adminData: Omit<User, 'createdAt'>) => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isLoading: false,
  error: null,

  loginAsAdmin: async (adminId: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would verify against a backend
      // For now, we'll check local storage
      const result = await db.getFirstAsync(
        'SELECT * FROM users WHERE openId = ? AND role = ?',
        [adminId, 'admin']
      );

      if (!result) {
        throw new Error('Admin not found');
      }

      set({
        user: result as User,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Login failed',
        isLoading: false,
      });
      throw error;
    }
  },

  loginAsEmployee: async (employeeId: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const result = await db.getFirstAsync(
        'SELECT e.*, u.id as adminId FROM employees e JOIN users u ON e.adminId = u.id WHERE e.employeeId = ? AND e.password = ?',
        [employeeId, password]
      );

      if (!result) {
        throw new Error('Employee credentials invalid');
      }

      // Create a temporary user object for employee
      const employeeUser: User = {
        id: result.adminId,
        openId: employeeId,
        name: result.name,
        email: result.email,
        role: 'user',
        createdAt: result.createdAt,
      };

      set({
        user: employeeUser,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Login failed',
        isLoading: false,
      });
      throw error;
    }
  },

  logout: async () => {
    set({ user: null });
  },

  createEmployee: async (adminId: number, employeeId: string, password: string, name: string) => {
    try {
      await db.runAsync(
        'INSERT INTO employees (adminId, employeeId, password, name) VALUES (?, ?, ?, ?)',
        [adminId, employeeId, password, name]
      );
    } catch (error) {
      throw error;
    }
  },

  initializeAdmin: async (adminData: Omit<User, 'createdAt'>) => {
    try {
      const now = Date.now();
      await db.runAsync(
        'INSERT OR REPLACE INTO users (id, openId, name, email, role, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [adminData.id, adminData.openId, adminData.name, adminData.email, adminData.role, now, now]
      );

      // Create settings entry for admin
      await db.runAsync(
        'INSERT OR IGNORE INTO settings (adminId, createdAt, updatedAt) VALUES (?, ?, ?)',
        [adminData.id, now, now]
      );

      set({ user: { ...adminData, createdAt: now } });
    } catch (error) {
      throw error;
    }
  },
}));
