import bcrypt from 'bcryptjs';
import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('gelateria.db');
db.pragma('foreign_keys = ON');

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'customer',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS menu (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    image_url TEXT,
    is_available INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    order_type TEXT NOT NULL, -- 'Dine-In' or 'Takeaway'
    total_amount REAL NOT NULL,
    payment_method TEXT NOT NULL,
    payment_status TEXT DEFAULT 'Pending',
    order_status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER,
    menu_id INTEGER,
    quantity INTEGER NOT NULL,
    price_at_time REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (menu_id) REFERENCES menu(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    description TEXT NOT NULL,
    amount REAL NOT NULL,
    category TEXT NOT NULL,
    expense_date DATE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed initial admin if not exists
const adminExists = db.prepare('SELECT * FROM users WHERE role = ?').get('admin');
if (!adminExists) {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)').run(
    'Admin User',
    'admin@gelomaster.com',
    hashedPassword,
    'admin'
  );
}

// Seed some menu items if empty
const menuCount = db.prepare('SELECT COUNT(*) as count FROM menu').get().count;
if (menuCount === 0) {
  const items = [
    ['Classic Vanilla', 'Rich and creamy Madagascar vanilla bean gelato.', 'Classic', 4.50, 'https://picsum.photos/seed/vanilla/400/300'],
    ['Dark Chocolate', '70% cocoa Belgian dark chocolate gelato.', 'Premium', 5.50, 'https://picsum.photos/seed/chocolate/400/300'],
    ['Sicilian Pistachio', 'Authentic roasted pistachios from Sicily.', 'Premium', 6.00, 'https://picsum.photos/seed/pistachio/400/300'],
    ['Summer Mango Sorbet', 'Fresh Alphonso mangoes, dairy-free.', 'Seasonal', 5.00, 'https://picsum.photos/seed/mango/400/300'],
    ['Stracciatella', 'Milk gelato with crunchy chocolate shavings.', 'Classic', 4.75, 'https://picsum.photos/seed/stracc/400/300']
  ];
  const stmt = db.prepare('INSERT INTO menu (name, description, category, price, image_url) VALUES (?, ?, ?, ?, ?)');
  items.forEach(item => stmt.run(...item));
}

export default db;
