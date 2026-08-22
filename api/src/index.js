const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middlewares
app.use(helmet()); // Secure HTTP headers
app.use(cors({ origin: process.env.CLIENT_URL || '*' })); // Restrict CORS

// Rate Limiting to prevent brute-force/DDoS
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per `window`
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});
app.use(limiter);

// Logging and Body Parsing
app.use(morgan('combined')); // Standard Apache combined log output
app.use(express.json({ limit: '10kb' })); // Limit body payload size

// Health Check Route for Kubernetes / Docker
app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// Main API Route
app.get('/api/v1', (req, res) => {
  res.status(200).json({
    message: 'Welcome to the Secure Enterprise API',
    version: '1.0.0'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log(`[SECURE API] Server is running on port ${PORT}`);
});
