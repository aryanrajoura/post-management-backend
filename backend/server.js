const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// routes
const postRoutes = require('./routes/posts');
const authRoutes = require('./routes/auth');

app.use('/api/posts', postRoutes);
app.use('/api/auth', authRoutes);

//Test route
app.get('/', (req, res) => {
  res.send('Backend is working!');
});

//mongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log('MongoDB connection error:', err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
