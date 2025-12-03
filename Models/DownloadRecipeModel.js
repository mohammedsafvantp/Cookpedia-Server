const mongoose = require('mongoose')

const downloadRecipeSchema = new mongoose.Schema({
    recipe_id: {
        type: String,
        required: true
    },
    recipe_name: {
        type: String,
        required: true
    },
    recipe_cuisine: {
        type: String,
        required: true
    },
    count: {
        type: Number,
        required: true
    }
})

const downloadRecipe = mongoose.model('downloadRecipe', downloadRecipeSchema)
module.exports = downloadRecipe