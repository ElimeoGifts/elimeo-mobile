import { create } from 'zustand';
import { db } from '../db/database';

export interface Product {
  id: number;
  adminId: number;
  name: string;
  price: number;
  stock: number;
  createdAt: number;
  updatedAt: number;
}

export interface Customer {
  id: number;
  adminId: number;
  name: string;
  phone: string;
  address: string | null;
  totalOrders: number;
  totalSpending: number;
  createdAt: number;
}

export interface Order {
  id: number;
  orderId: string;
  adminId: number;
  employeeId: number | null;
  customerId: number;
  productId: number;
  quantity: number;
  price: number;
  total: number;
  syncStatus: string;
  createdAt: number;
}

interface BusinessStore {
  products: Product[];
  customers: Customer[];
  orders: Order[];
  isLoading: boolean;
  error: string | null;

  // Product operations
  fetchProducts: (adminId: number) => Promise<void>;
  createProduct: (adminId: number, name: string, price: number, stock: number) => Promise<Product>;
  updateProduct: (id: number, name: string, price: number, stock: number) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;

  // Customer operations
  fetchCustomers: (adminId: number) => Promise<void>;
  createCustomer: (adminId: number, name: string, phone: string, address?: string) => Promise<Customer>;
  searchCustomers: (adminId: number, query: string) => Promise<Customer[]>;

  // Order operations
  fetchOrders: (adminId: number) => Promise<void>;
  createOrder: (adminId: number, employeeId: number | null, customerId: number, productId: number, quantity: number) => Promise<Order>;
  getTodayOrders: (adminId: number, employeeId?: number) => Promise<Order[]>;
}

export const useBusinessStore = create<BusinessStore>((set, get) => ({
  products: [],
  customers: [],
  orders: [],
  isLoading: false,
  error: null,

  // Product operations
  fetchProducts: async (adminId: number) => {
    set({ isLoading: true });
    try {
      const result = await db.getAllAsync(
        'SELECT * FROM products WHERE adminId = ? ORDER BY name',
        [adminId]
      );
      set({ products: result as Product[], isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch products', isLoading: false });
    }
  },

  createProduct: async (adminId: number, name: string, price: number, stock: number) => {
    try {
      const now = Date.now();
      const result = await db.runAsync(
        'INSERT INTO products (adminId, name, price, stock, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)',
        [adminId, name, price, stock, now, now]
      );

      const newProduct: Product = {
        id: result.lastInsertRowId as number,
        adminId,
        name,
        price,
        stock,
        createdAt: now,
        updatedAt: now,
      };

      set((state) => ({
        products: [...state.products, newProduct],
      }));

      return newProduct;
    } catch (error) {
      throw error;
    }
  },

  updateProduct: async (id: number, name: string, price: number, stock: number) => {
    try {
      const now = Date.now();
      await db.runAsync(
        'UPDATE products SET name = ?, price = ?, stock = ?, updatedAt = ? WHERE id = ?',
        [name, price, stock, now, id]
      );

      set((state) => ({
        products: state.products.map((p) =>
          p.id === id ? { ...p, name, price, stock, updatedAt: now } : p
        ),
      }));
    } catch (error) {
      throw error;
    }
  },

  deleteProduct: async (id: number) => {
    try {
      await db.runAsync('DELETE FROM products WHERE id = ?', [id]);
      set((state) => ({
        products: state.products.filter((p) => p.id !== id),
      }));
    } catch (error) {
      throw error;
    }
  },

  // Customer operations
  fetchCustomers: async (adminId: number) => {
    set({ isLoading: true });
    try {
      const result = await db.getAllAsync(
        'SELECT * FROM customers WHERE adminId = ? ORDER BY name',
        [adminId]
      );
      set({ customers: result as Customer[], isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch customers', isLoading: false });
    }
  },

  createCustomer: async (adminId: number, name: string, phone: string, address?: string) => {
    try {
      const now = Date.now();
      const result = await db.runAsync(
        'INSERT INTO customers (adminId, name, phone, address, createdAt) VALUES (?, ?, ?, ?, ?)',
        [adminId, name, phone, address || null, now]
      );

      const newCustomer: Customer = {
        id: result.lastInsertRowId as number,
        adminId,
        name,
        phone,
        address: address || null,
        totalOrders: 0,
        totalSpending: 0,
        createdAt: now,
      };

      set((state) => ({
        customers: [...state.customers, newCustomer],
      }));

      return newCustomer;
    } catch (error) {
      throw error;
    }
  },

  searchCustomers: async (adminId: number, query: string) => {
    try {
      const result = await db.getAllAsync(
        'SELECT * FROM customers WHERE adminId = ? AND (name LIKE ? OR phone LIKE ?) ORDER BY name',
        [adminId, `%${query}%`, `%${query}%`]
      );
      return result as Customer[];
    } catch (error) {
      throw error;
    }
  },

  // Order operations
  fetchOrders: async (adminId: number) => {
    set({ isLoading: true });
    try {
      const result = await db.getAllAsync(
        'SELECT * FROM orders WHERE adminId = ? ORDER BY createdAt DESC',
        [adminId]
      );
      set({ orders: result as Order[], isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch orders', isLoading: false });
    }
  },

  createOrder: async (adminId: number, employeeId: number | null, customerId: number, productId: number, quantity: number) => {
    try {
      const now = Date.now();
      const orderId = `ORD-${new Date(now).toISOString().split('T')[0].replace(/-/g, '')}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;

      // Get product price
      const product = await db.getFirstAsync('SELECT price FROM products WHERE id = ?', [productId]);
      if (!product) throw new Error('Product not found');

      const price = product.price;
      const total = price * quantity;

      // Create order
      const result = await db.runAsync(
        'INSERT INTO orders (orderId, adminId, employeeId, customerId, productId, quantity, price, total, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [orderId, adminId, employeeId, customerId, productId, quantity, price, total, now]
      );

      // Deduct stock
      await db.runAsync(
        'UPDATE products SET stock = stock - ? WHERE id = ?',
        [quantity, productId]
      );

      // Update customer stats
      await db.runAsync(
        'UPDATE customers SET totalOrders = totalOrders + 1, totalSpending = totalSpending + ? WHERE id = ?',
        [total, customerId]
      );

      const newOrder: Order = {
        id: result.lastInsertRowId as number,
        orderId,
        adminId,
        employeeId: employeeId || null,
        customerId,
        productId,
        quantity,
        price,
        total,
        syncStatus: 'pending',
        createdAt: now,
      };

      set((state) => ({
        orders: [newOrder, ...state.orders],
      }));

      return newOrder;
    } catch (error) {
      throw error;
    }
  },

  getTodayOrders: async (adminId: number, employeeId?: number) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayTimestamp = today.getTime();

      let query = 'SELECT * FROM orders WHERE adminId = ? AND createdAt >= ? ORDER BY createdAt DESC';
      let params: any[] = [adminId, todayTimestamp];

      if (employeeId) {
        query += ' AND employeeId = ?';
        params.push(employeeId);
      }

      const result = await db.getAllAsync(query, params);
      return result as Order[];
    } catch (error) {
      throw error;
    }
  },
}));
