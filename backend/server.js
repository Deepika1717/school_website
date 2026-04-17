const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'src/uploads')));

// Routes
app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api', require('./src/routes/public.routes'));
app.use('/api/admin', require('./src/routes/admin.routes'));
app.use('/api/teacher', require('./src/routes/teacher.routes'));
app.use('/api/student', require('./src/routes/student.routes'));
app.use('/api/parent', require('./src/routes/parent.routes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Edvora API is running 🚀' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Edvora backend running at http://localhost:${PORT}`);
});
