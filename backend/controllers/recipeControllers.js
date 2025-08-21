import Recipe from '../models/recipeModel.js'


export const getRecipes = async(req, res) => {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 10
        const skip = (page - 1) * limit

        const recipes = await Recipe.find()
        .sort({ rating: -1})
        .skip(skip)
        .limit(limit)

        const total = await Recipe.countDocuments()

        res.status(200).json({ page, limit, total, data: recipes})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}


export const searchRecipes = async (req, res) => {
  try {
    const { title, cuisine, rating, total_time, calories } = req.query;
    const query = {};

    if (title) query.title = { $regex: title, $options: "i" };
    if (cuisine) query.cuisine = cuisine;

    if (rating) {
      if (rating.startsWith(">=")) query.rating = { $gte: parseFloat(rating.slice(2)) };
      else if (rating.startsWith("<=")) query.rating = { $lte: parseFloat(rating.slice(2)) };
      else if (rating.startsWith("=")) query.rating = parseFloat(rating.slice(1));
    }

    if (total_time) {
      if (total_time.startsWith("<=")) query.total_time = { $lte: parseInt(total_time.slice(2)) };
      else if (total_time.startsWith(">=")) query.total_time = { $gte: parseInt(total_time.slice(2)) };
      else if (total_time.startsWith("=")) query.total_time = parseInt(total_time.slice(1));
    }

    if (calories) {
      if (calories.startsWith("<=")) query["nutrients.calories"] = { $lte: calories.slice(2) };
      else if (calories.startsWith(">=")) query["nutrients.calories"] = { $gte: calories.slice(2) };
      else if (calories.startsWith("=")) query["nutrients.calories"] = calories.slice(1);
    }

    const recipes = await Recipe.find(query);
    res.json({ data: recipes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};