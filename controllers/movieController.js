
const Movie = require('../models/Movie');
const Review = require('../models/Review');

//create movie
exports.createMovie = async(req , res) => {
try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
} catch(err){
    res.status(400).json({ error: err.message});
}
};

//get all movies
exports.getAllMovies = async(req, res) => {
    try{
        const movies = await Movie.find();
        res.json(movies);
    } catch(err){
        res.status(500).json({ error: err.message});
    }
};

// Get movie with average rating
exports.getMovieById = async(req,res) => {
    try {
        const movie = await Movie.findById(req.params.id);
         if(!movie){
            res.status(404).json({ error: " Movie not found"});
         }
        const reviews = await Review.find({ movie: movie._id });
        
       const averageRating =   reviews.length
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(2)
      : "No ratings yet";

      res.json({ movie, averageRating});
    }
    catch(error){
        res.status(500).json({ error: err.message});
    }
};


exports.getAllMoviesPaginated = async (req,res) => {
    let { page, limit } = req.query;
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 5;

    if(page < 1) page = 1;
    if(limit < 1) limit = 1;
    if(limit > 50) limit = 50; //max cap

    const skip = (page - 1) * limit;
    //db.movies.find().skip(10).limit(5)
//So the client will get documents 11‑15.

    const totalResults = await Movie.countDocuments({});
    const totalPages = Math.ceil(totalResults / limit);

    const movies = await Movie.find({})
    // .sort({ createdAt: -1 })/newest first
    .skip(skip)
    .limit(limit);

    res.json({
        page,
        limit,
        totalPages,
        totalResults,
        results: movies
    });
};



// limit = 5 means each page has 5 items.
// page = 1 shows items 1‑5.
// page = 2 shows items 6‑10.
// page = 3 shows items 11‑15.

