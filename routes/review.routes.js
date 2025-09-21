const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');


console.log('reviewController:', reviewController);

router.post('/', reviewController.createReview);
router.get('/:movieId', reviewController.getReviewsByMovie);

module.exports = router;
