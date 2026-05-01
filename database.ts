import * as SQLite from 'expo-sqlite';
import { z } from 'zod';

const db = SQLite.openDatabaseSync('elimeo.db');

export async function initializeDatabase() {
  try {
    // Create users table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY,
        openId TEXT UNIQUE NOT NULL,
        name TEXT,
        email TEXT,
        role TEXT DEFAULT 'user',
        createdAt INTEGER DEFAULT (strftime('%s', 'now') * 1000),
        updatedAt INTEGER DEFAULT (strftime('%s', 'now') * 1000)
      );
    `);

    // Create employees table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS employees (
        id INTEGER PRIMARY KEY,
        adminId INTEGER NOT NULL,
        employeeId TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        name TEXT,
        email TEXT,
        createdAt INTEGER DEFAULT (strftime('%s', 'now') * 1000),
        FOREIGN KEY (adminId) REFERENCES users(id)
      );
    `);

    // Create products table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY,
        adminId INTEGER NOT NULL,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        stock INTEGER NOT NULL,
        createdAt INTEGER DEFAULT (strftime('%s', 'now') * 1000),
        updatedAt INTEGER DEFAULT (strftime('%s', 'now') * 1000),
        FOREIGN KEY (adminId) REFERENCES users(id)
      );
    `);

    // Create customers table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY,
        adminId INTEGER NOT NULL,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        address TEXT,
        totalOrders INTEGER DEFAULT 0,
        totalSpending REAL DEFAULT 0,
        createdAt INTEGER DEFAULT (strftime('%s', 'now') * 1000),
        FOREIGN KEY (adminId) REFERENCES users(id)
      );
    `);

    // Create orders table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY,
        orderId TEXT UNIQUE NOT NULL,
        adminId INTEGER NOT NULL,
        employeeId INTEGER,
        customerId INTEGER NOT NULL,
        productId INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        total REAL NOT NULL,
        syncStatus TEXT DEFAULT 'pending',
        createdAt INTEGER DEFAULT (strftime('%s', 'now') * 1000),
        FOREIGN KEY (adminId) REFERENCES users(id),
        FOREIGN KEY (employeeId) REFERENCES employees(id),
        FOREIGN KEY (customerId) REFERENCES customers(id),
        FOREIGN KEY (productId) REFERENCES products(id)
      );
    `);

    // Create settings table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS settings (
        id INTEGER PRIMARY KEY,
        adminId INTEGER NOT NULL UNIQUE,
        logoUrl TEXT,
        darkMode INTEGER DEFAULT 0,
        createdAt INTEGER DEFAULT (strftime('%s', 'now') * 1000),
        updatedAt INTEGER DEFAULT (strftime('%s', 'now') * 1000),
        FOREIGN KEY (adminId) REFERENCES users(id)
      );
    `);

    console.log('[DB] Database initialized successfully');
  } catch (error) {
    console.error('[DB] Failed to initialize database:', error);
    throw error;
  }
}

export { db };
