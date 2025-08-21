import mongoose from 'mongoose'

const recipeSchema = new mongoose.Schema({
    Contient: {type: String},
    Country_State: {type: String},
    cuisine: {type: String,},
    title: {type: String,},
    URL: {type: String},
    rating: {type: Number},
    prep_time: {type: Number},
    cook_time: {type: Number},
    total_time: {type: Number},
    description: {type: String},
    ingredients: {type: [String]},
    instructions: {type: [String]},
    nutrients: {
        type: Object
    },
    serves: {type: String}
})

const Recipe = mongoose.model('Recipe', recipeSchema )
export default Recipe