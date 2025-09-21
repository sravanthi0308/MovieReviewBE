const Review = require('../models/Review');



const createReview = async(req , res) => {
    try {
        const { movie, rating, comment}= req.body;

        const review = await Review.create({ movie, rating, comment });
         res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get reviews for a movie
const getReviewsByMovie = async(req,res) => {
try {
     const reviews = await Review.find({ movie: req.params.movieId });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Export both functions
module.exports = {
  createReview,
  getReviewsByMovie,
};
