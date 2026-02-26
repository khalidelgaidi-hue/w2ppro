require('dotenv').config();

const express = require('express');
const cors = require("cors");
const pkg = require('../package.json');

const regionRoutes = require('./routes/region.routes');
const electricityRoutes = require('./routes/electricity.routes');

const config = require('./core/config');
const connectDatabase = require('./core/database');
const logger = require('./core/logger');
const errorHandler = require('./core/errorHandler');

// Routers
const productRoutes = require('./app/products/products.routes');
const orderRoutes = require('./app/orders/orders.routes');
const userRoutes = require('./app/users/users.routes');
const fileRoutes = require('./app/files/files.routes');
const statusRoutes = require('./app/status/status.routes');
const dbTestRoutes = require('./app/routes/dbTest.routes');
const appliancesRoutes = require('./app/appliances/appliances.routes');

// Initiera DB
connectDatabase();

const app = express();

// ⭐ CORS MÅSTE KOMMA FÖRST
app.use(cors({
  origin: "http://localhost:5173"
}));

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use('/location', regionRoutes);
app.use('/electricity', electricityRoutes);
app.use('/api/appliances', appliancesRoutes);


app.get('/api/version', (req, res) => {
  res.json({
    name: pkg.name,
    version: pkg.version,
    commit: (process.env.GIT_COMMIT || 'unknown').trim(),
    environment: process.env.NODE_ENV || 'development'
  });
});

app.use('/api/status', statusRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/files', fileRoutes);

// DB test
app.use('/db-test', dbTestRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.send('W2PPro backend is running');
});

// Global error handler
app.use(errorHandler);

module.exports = app;
