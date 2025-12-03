const mongoose = require('mongoose')

const savedRecipeSchema = new mongoose.Schema({
    userId: {
        required: true,
        type: String
    },
    recipe_id: {
        required: true,
        type: String
    },
    name: {
        type: String,
        required: true
    },
    image: {
        required: true,
        type: String
    }
})

const saved_recipes = mongoose.model('saved_recipes', savedRecipeSchema)

module.exports = saved_recipes