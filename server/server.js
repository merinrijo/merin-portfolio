require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const contactRoutes = require('./routes/contactRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Connect to MongoDB before the server starts accepting requests.
connectDB();

const app = express();

// Allow the React frontend (a different origin during development) to call this API.
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple health check route, useful for confirming the API is running.
app.get('/', (req, res) => {
  res.json({ message: 'Portfolio API is running.' });
});

app.use('/api/contact', contactRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});