import express from 'express'
// import Recipe from '../models/recipeModel.js'
import { getRecipes, searchRecipes } from '../controllers/recipeControllers.js'

const router = express.Router()

router.get('/', getRecipes)
router.get('/search', searchRecipes)
 
export default router