const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Route imports
const movieRoutes = require('./routes/movie.routes');
const reviewRoutes = require('./routes/review.routes');


dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// Routes
app.use('/api/movies', movieRoutes);
app.use('/api/reviews', reviewRoutes);


// DB & Server Start
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(5000, () => {
          console.log('✅ MongoDB connected');

      console.log('Server running on http://localhost:5000');
    });
  })
  .catch(err => console.log(err));
