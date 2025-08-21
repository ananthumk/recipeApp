import mongoose from 'mongoose'
import Recipe from './models/recipeModel.js'

import fs from 'fs'
import dotenv from 'dotenv'
dotenv.config()



mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const data = JSON.parse(fs.readFileSync("data/US_recipes.json", "utf-8"));
console.log('Datas', data)

async function importData() {
  try {
    await Recipe.deleteMany();
    const cleanedData = Object.values(data).map(recipe => {
      recipe.rating = isNaN(recipe.rating) ? null : recipe.rating;
      recipe.prep_time = isNaN(recipe.prep_time) ? null : recipe.prep_time;
      recipe.cook_time = isNaN(recipe.cook_time) ? null : recipe.cook_time;
      recipe.total_time = isNaN(recipe.total_time) ? null : recipe.total_time;
      return recipe;
    });

await Recipe.insertMany(cleanedData);

    console.log("Data Imported!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

importData()