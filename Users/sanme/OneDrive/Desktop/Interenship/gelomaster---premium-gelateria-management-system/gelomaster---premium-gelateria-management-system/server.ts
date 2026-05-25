import express from 'express';
import { createServer as createViteServer } from 'vite';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db from './src/server/db.ts';
import PDFDocument from 'pdfkit';
import { format, startOfDay, endOfDay, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear } from 'date-fns';

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'gelato-secret-key-2026';

app.use(express.json());

// Auth Middleware
const authenticate = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    console.log('No token provided');
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.log('Token verification failed:', err);
    res.status(401).json({ error: 'Invalid token' });
  }
};

const isAdmin = (req: any, res: any, next: any) => {
  if (req.user.role !== 'admin') {
    console.log('User is not admin:', req.user.role);
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
};

// --- AUTH ROUTES ---
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  try {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const result = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(name, email, hashedPassword);
    res.json({ id: result.lastInsertRowid, message: 'User registered' });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user: any = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: { id: user.id, name: user.name, role: user.role, email: user.email } });
});

// --- MENU ROUTES ---
app.get('/api/menu', (req, res) => {
  const items = db.prepare('SELECT * FROM menu ORDER BY category, name').all();
  res.json(items);
});

app.post('/api/menu', authenticate, isAdmin, (req, res) => {
  const { name, description, category, price, image_url, is_available } = req.body;
  const result = db.prepare('INSERT INTO menu (name, description, category, price, image_url, is_available) VALUES (?, ?, ?, ?, ?, ?)')
    .run(name, description, category, price, image_url, Number(is_available));
  res.json({ id: result.lastInsertRowid });
});

app.put('/api/menu/:id', authenticate, isAdmin, (req, res) => {
  const { name, description, category, price, image_url, is_available } = req.body;
  db.prepare('UPDATE menu SET name=?, description=?, category=?, price=?, image_url=?, is_available=? WHERE id=?')
    .run(name, description, category, price, image_url, Number(is_available), req.params.id);
  res.json({ message: 'Updated' });
});

app.delete('/api/menu/:id', authenticate, isAdmin, (req, res) => {
  const id = Number(req.params.id);
  console.log(`Attempting to delete menu item: ${id}`);
  try {
    const result = db.prepare('DELETE FROM menu WHERE id=?').run(id);
    console.log(`Delete result:`, result);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Menu item not found' });
    }
    res.json({ message: 'Deleted' });
  } catch (err: any) {
    console.error(`Delete error:`, err);
    res.status(500).json({ error: err.message });
  }
});

// --- ORDER ROUTES ---
app.post('/api/orders', authenticate, (req, res) => {
  const { order_type, items, payment_method } = req.body;
  const total_amount = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
  
  // Simulate payment processing for online methods
  let payment_status = 'Pending';
  if (payment_method === 'Google Pay' || payment_method === 'Paytm') {
    payment_status = 'Completed'; // Simulated success
  }

  const transaction = db.transaction(() => {
    const result = db.prepare('INSERT INTO orders (user_id, order_type, total_amount, payment_method, payment_status) VALUES (?, ?, ?, ?, ?)')
      .run((req as any).user.id, order_type, total_amount, payment_method, payment_status);
    const orderId = result.lastInsertRowid;
    
    const itemStmt = db.prepare('INSERT INTO order_items (order_id, menu_id, quantity, price_at_time) VALUES (?, ?, ?, ?)');
    for (const item of items) {
      itemStmt.run(orderId, item.id, item.quantity, item.price);
    }
    return orderId;
  });

  const orderId = transaction();
  res.json({ id: orderId, message: 'Order placed successfully' });
});

app.get('/api/orders', authenticate, isAdmin, (req, res) => {
  const orders = db.prepare(`
    SELECT o.*, u.name as user_name,
    (SELECT GROUP_CONCAT(m.name || ' (x' || oi.quantity || ')', ', ') 
     FROM order_items oi 
     JOIN menu m ON oi.menu_id = m.id 
     WHERE oi.order_id = o.id) as items_summary
    FROM orders o 
    JOIN users u ON o.user_id = u.id 
    ORDER BY o.created_at DESC
  `).all();
  res.json(orders);
});

app.patch('/api/orders/:id', authenticate, isAdmin, (req, res) => {
  const { order_status, payment_status } = req.body;
  db.prepare('UPDATE orders SET order_status = COALESCE(?, order_status), payment_status = COALESCE(?, payment_status) WHERE id = ?')
    .run(order_status, payment_status, req.params.id);
  res.json({ message: 'Order updated' });
});

// --- EXPENSE ROUTES ---
app.get('/api/expenses', authenticate, isAdmin, (req, res) => {
  const expenses = db.prepare('SELECT * FROM expenses ORDER BY expense_date DESC').all();
  res.json(expenses);
});

app.post('/api/expenses', authenticate, isAdmin, (req, res) => {
  const { description, amount, category, expense_date } = req.body;
  const result = db.prepare('INSERT INTO expenses (description, amount, category, expense_date) VALUES (?, ?, ?, ?)')
    .run(description, amount, category, expense_date);
  res.json({ id: result.lastInsertRowid });
});

app.delete('/api/expenses/:id', authenticate, isAdmin, (req, res) => {
  const id = Number(req.params.id);
  console.log(`Attempting to delete expense: ${id}`);
  try {
    const result = db.prepare('DELETE FROM expenses WHERE id=?').run(id);
    console.log(`Delete result:`, result);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Expense record not found' });
    }
    res.json({ message: 'Deleted' });
  } catch (err: any) {
    console.error(`Delete error:`, err);
    res.status(500).json({ error: err.message });
  }
});

// --- ANALYTICS & REPORTS ---
app.get('/api/analytics/overview', authenticate, isAdmin, (req, res) => {
  const now = new Date();
  const today = format(now, 'yyyy-MM-dd');
  
  const stats = {
    totalOrders: db.prepare('SELECT COUNT(*) as count FROM orders').get().count,
    dailySales: db.prepare('SELECT SUM(total_amount) as total FROM orders WHERE date(created_at) = ?').get(today).total || 0,
    weeklySales: db.prepare("SELECT SUM(total_amount) as total FROM orders WHERE created_at >= date('now', 'weekday 0', '-7 days')").get().total || 0,
    monthlySales: db.prepare("SELECT SUM(total_amount) as total FROM orders WHERE strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now')").get().total || 0,
    yearlySales: db.prepare("SELECT SUM(total_amount) as total FROM orders WHERE strftime('%Y', created_at) = strftime('%Y', 'now')").get().total || 0,
    totalExpenses: db.prepare('SELECT SUM(amount) as total FROM expenses').get().total || 0,
  };
  
  res.json({ ...stats, netProfit: stats.yearlySales - stats.totalExpenses });
});

app.get('/api/reports/generate', authenticate, isAdmin, async (req, res) => {
  const { type, startDate, endDate } = req.query;
  let query = '';
  let params: any[] = [];
  
  const doc = new PDFDocument();
  const filename = `Report_${type}_${Date.now()}.pdf`;
  
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=${filename}`);
  doc.pipe(res);

  doc.fontSize(24).fillColor('#db2777').text(`Di Valore - ${type} Report`, { align: 'center' });
  doc.fontSize(10).fillColor('#6b7280').text(`Generated on: ${format(new Date(), 'PPP p')}`, { align: 'center' });
  doc.moveDown(2);

  // Fetch data based on type
  let sales = 0;
  let expenses = 0;

  if (type === 'Daily') {
    const today = format(new Date(), 'yyyy-MM-dd');
    sales = db.prepare('SELECT SUM(total_amount) as total FROM orders WHERE date(created_at) = ?').get(today).total || 0;
    expenses = db.prepare('SELECT SUM(amount) as total FROM expenses WHERE expense_date = ?').get(today).total || 0;
  } else if (type === 'Weekly') {
    sales = db.prepare("SELECT SUM(total_amount) as total FROM orders WHERE created_at >= date('now', 'weekday 0', '-7 days')").get().total || 0;
    expenses = db.prepare("SELECT SUM(amount) as total FROM expenses WHERE expense_date >= date('now', 'weekday 0', '-7 days')").get().total || 0;
  } else if (type === 'Monthly') {
    sales = db.prepare("SELECT SUM(total_amount) as total FROM orders WHERE strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now')").get().total || 0;
    expenses = db.prepare("SELECT SUM(amount) as total FROM expenses WHERE strftime('%Y-%m', expense_date) = strftime('%Y-%m', 'now')").get().total || 0;
  } else if (type === 'Custom' && startDate && endDate) {
    sales = db.prepare('SELECT SUM(total_amount) as total FROM orders WHERE date(created_at) BETWEEN ? AND ?').get(startDate, endDate).total || 0;
    expenses = db.prepare('SELECT SUM(amount) as total FROM expenses WHERE expense_date BETWEEN ? AND ?').get(startDate, endDate).total || 0;
  }

  // Summary Box
  doc.rect(50, doc.y, 500, 80).fill('#fdf2f8').stroke('#fbcfe8');
  doc.fillColor('#db2777').fontSize(12).text('Financial Summary', 70, doc.y + 15);
  doc.fillColor('#374151').fontSize(10);
  doc.text(`Total Sales: INR ${sales.toFixed(2)}`, 70, doc.y + 10);
  doc.text(`Total Expenses: INR ${expenses.toFixed(2)}`, 70, doc.y + 5);
  doc.fontSize(12).fillColor('#db2777').text(`Net Profit: INR ${(sales - expenses).toFixed(2)}`, 70, doc.y + 5);
  
  doc.moveDown(4);

  // Table Header
  const tableTop = doc.y;
  doc.rect(50, tableTop, 500, 25).fill('#db2777');
  doc.fillColor('#ffffff').fontSize(10).text('Order ID', 70, tableTop + 8);
  doc.text('Date', 150, tableTop + 8);
  doc.text('Method', 300, tableTop + 8);
  doc.text('Amount', 450, tableTop + 8, { align: 'right' });

  // Table Rows
  const orders: any = db.prepare(`
    SELECT id, total_amount, payment_method, created_at 
    FROM orders 
    ORDER BY created_at DESC
    LIMIT 20
  `).all();

  let rowY = tableTop + 25;
  orders.forEach((o: any, i: number) => {
    if (i % 2 === 0) doc.rect(50, rowY, 500, 20).fill('#fdf2f8');
    doc.fillColor('#374151').fontSize(9);
    doc.text(`#${o.id}`, 70, rowY + 6);
    doc.text(format(new Date(o.created_at), 'MMM d, HH:mm'), 150, rowY + 6);
    doc.text(o.payment_method, 300, rowY + 6);
    doc.text(`INR ${o.total_amount.toFixed(2)}`, 450, rowY + 6, { align: 'right' });
    rowY += 20;
  });

  doc.end();
});

app.get('/api/reports/analytics', authenticate, isAdmin, async (req, res) => {
  const doc = new PDFDocument();
  const filename = `Analytics_Report_${Date.now()}.pdf`;
  
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=${filename}`);
  doc.pipe(res);

  doc.fontSize(24).fillColor('#db2777').text('Di Valore - Advanced Analytics Report', { align: 'center' });
  doc.fontSize(10).fillColor('#6b7280').text(`Generated on: ${format(new Date(), 'PPP p')}`, { align: 'center' });
  doc.moveDown(2);

  // Difference Data (Mocked for now as in frontend)
  doc.fontSize(16).fillColor('#db2777').text('Difference Reports', { underline: true });
  doc.moveDown(0.5);
  const diffData = [
    { period: 'Today vs Yesterday', current: 450, previous: 380, diff: 70, growth: 18.4 },
    { period: 'This Week vs Last Week', current: 3200, previous: 2900, diff: 300, growth: 10.3 },
    { period: 'This Month vs Last Month', current: 12500, previous: 13200, diff: -700, growth: -5.3 },
  ];
  diffData.forEach(row => {
    doc.fontSize(10).fillColor('#374151').text(`${row.period}: Current: INR ${row.current}, Previous: INR ${row.previous}, Growth: ${row.growth}%`);
  });
  doc.moveDown(2);

  // Forecast Data
  doc.fontSize(16).fillColor('#db2777').text('Forecast Reports', { underline: true });
  doc.moveDown(0.5);
  const forecastData = [
    { target: 'Next Day Sales', predicted: 480, confidence: 'High' },
    { target: 'Next Week Sales', predicted: 3400, confidence: 'Medium' },
    { target: 'Next Month Sales', predicted: 14000, confidence: 'Medium' },
  ];
  forecastData.forEach(row => {
    doc.fontSize(10).fillColor('#374151').text(`${row.target}: Predicted: INR ${row.predicted}, Confidence: ${row.confidence}`);
  });
  doc.moveDown(2);

  // Top Flavors
  doc.fontSize(16).fillColor('#db2777').text('Top Performing Flavors', { underline: true });
  doc.moveDown(0.5);
  const topFlavors = [
    { flavor: 'Sicilian Pistachio', orders: 145, revenue: 870 },
    { flavor: 'Dark Chocolate', orders: 132, revenue: 726 },
    { flavor: 'Classic Vanilla', orders: 98, revenue: 441 },
  ];
  topFlavors.forEach(row => {
    doc.fontSize(10).fillColor('#374151').text(`${row.flavor}: Orders: ${row.orders}, Revenue: INR ${row.revenue}`);
  });

  doc.end();
});

// --- VITE MIDDLEWARE ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
