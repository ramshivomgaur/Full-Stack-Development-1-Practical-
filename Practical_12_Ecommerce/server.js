const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({ secret: process.env.SESSION_SECRET || 'shopease-classroom-demo-secret', resave: false, saveUninitialized: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'Views'));
app.use(express.static(path.join(__dirname, 'public')));

const products = [
  { id: 'p1', name: 'Studio Headphones', category: 'Electronics', price: 2499, emoji: '🎧', color: 'lavender', description: 'Rich, balanced sound for wherever the day takes you.', stock: 18 },
  { id: 'p2', name: 'Everyday Tote', category: 'Lifestyle', price: 899, emoji: '👜', color: 'peach', description: 'A roomy canvas carryall made for everyday adventures.', stock: 24 },
  { id: 'p3', name: 'Cloud Knit Sweater', category: 'Clothing', price: 1899, emoji: '🧶', color: 'mint', description: 'Soft, relaxed layers for slow mornings and cool evenings.', stock: 12 },
  { id: 'p4', name: 'Ceramic Pour-over Set', category: 'Home', price: 1599, emoji: '☕', color: 'butter', description: 'Make your morning ritual a little more beautiful.', stock: 9 },
  { id: 'p5', name: 'Pocket Film Camera', category: 'Electronics', price: 3299, emoji: '📷', color: 'sky', description: 'Save the little moments with a playful film camera.', stock: 7 },
  { id: 'p6', name: 'Sunday Market Flowers', category: 'Lifestyle', price: 699, emoji: '💐', color: 'rose', description: 'A cheerful bunch to brighten someone’s day.', stock: 30 },
  { id: 'p7', name: 'Desk Buddy Lamp', category: 'Home', price: 1299, emoji: '💡', color: 'butter', description: 'A warm glow and a happy little shape for your desk.', stock: 15 },
  { id: 'p8', name: 'Weekend Sneakers', category: 'Clothing', price: 2799, emoji: '👟', color: 'mint', description: 'Lightweight everyday comfort, from the first step.', stock: 11 }
];
const orders = [];
const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
app.use((req, res, next) => { req.session.cart ||= {}; res.locals.cartCount = Object.values(req.session.cart).reduce((a, b) => a + b, 0); res.locals.money = money; next(); });
app.get('/', (req, res) => res.render('home', { products, categories: ['All', ...new Set(products.map(p => p.category))] }));
app.post('/cart/add/:id', (req, res) => { const p = products.find(x => x.id === req.params.id); if (p) req.session.cart[p.id] = Math.min((req.session.cart[p.id] || 0) + 1, p.stock); res.redirect(req.get('referer') || '/'); });
app.get('/cart', (req, res) => { const items = Object.entries(req.session.cart).map(([id, qty]) => ({ product: products.find(p => p.id === id), qty })).filter(x => x.product); res.render('cart', { items, total: items.reduce((n, x) => n + x.product.price * x.qty, 0) }); });
app.post('/cart/update/:id', (req, res) => { const qty = Number(req.body.qty); const p = products.find(x => x.id === req.params.id); if (!p || !Number.isInteger(qty) || qty < 1) delete req.session.cart[req.params.id]; else req.session.cart[p.id] = Math.min(qty, p.stock); res.redirect('/cart'); });
app.post('/cart/remove/:id', (req, res) => { delete req.session.cart[req.params.id]; res.redirect('/cart'); });
app.get('/checkout', (req, res) => { const items = Object.entries(req.session.cart).map(([id, qty]) => ({ product: products.find(p => p.id === id), qty })).filter(x => x.product); if (!items.length) return res.redirect('/cart'); res.render('checkout', { items, total: items.reduce((n, x) => n + x.product.price * x.qty, 0) }); });
app.post('/checkout', (req, res) => { const { name, email, address, payment } = req.body; const items = Object.entries(req.session.cart).map(([id, qty]) => ({ product: products.find(p => p.id === id), qty })).filter(x => x.product); if (!items.length || !name?.trim() || !email?.trim() || !address?.trim() || !payment) return res.redirect('/checkout'); const order = { id: `SE-${Date.now().toString().slice(-8)}`, name: name.trim(), email: email.trim(), address: address.trim(), payment, items: items.map(x => ({ name: x.product.name, emoji: x.product.emoji, price: x.product.price, qty: x.qty })), total: items.reduce((n, x) => n + x.product.price * x.qty, 0), date: new Date() }; orders.unshift(order); req.session.cart = {}; res.redirect(`/orders/${order.id}`); });
app.get('/orders', (req, res) => res.render('orders', { orders, confirmation: false }));
app.get('/orders/:id', (req, res) => { const order = orders.find(o => o.id === req.params.id); if (!order) return res.redirect('/orders'); res.render('orders', { orders: [order], confirmation: true }); });
app.get('/seller', (req, res) => res.render('admin', { products }));
app.post('/seller/products', (req, res) => { const { name, category, price, emoji, description, stock } = req.body; if (!name?.trim() || !category?.trim() || Number(price) <= 0) return res.redirect('/seller'); products.unshift({ id: `p${Date.now()}`, name: name.trim(), category: category.trim(), price: Number(price), emoji: emoji || '✨', color: 'lavender', description: description || 'A lovely find from our independent sellers.', stock: Math.max(0, Number(stock) || 0) }); res.redirect('/seller'); });
app.post('/seller/products/:id', (req, res) => { const p = products.find(x => x.id === req.params.id); if (p) { const { name, category, price, emoji, description, stock } = req.body; Object.assign(p, { name: name.trim(), category: category.trim(), price: Number(price), emoji: emoji || '✨', description: description || '', stock: Math.max(0, Number(stock) || 0) }); } res.redirect('/seller'); });
app.use((req, res) => res.status(404).send('Page not found · <a href="/">Back to the shop</a>'));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`ShopEase is ready at http://localhost:${port}`));
