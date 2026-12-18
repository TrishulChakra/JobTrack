
const express = require('express');
const cors = require('cors');

const applicationRoutes = require('./routes/applicationRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'JobTrack API is running!',
  });
});

// Application routes
app.use('/api/applications', applicationRoutes);

// Centralized error handler (must come after routes)
app.use(errorHandler);

module.exports = app;
