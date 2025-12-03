const mongoose = require('mongoose')

const userDownloadSchema = new mongoose.Schema({
    recipe_image: {
        required: true,
        type: String
    },
    recipe_name: {
        type: String,
        required: true
    },
    userId: {
        required: true,
        type: String
    },
    recipe_id:{
        required:true,
        type:String
    }
})

const userDownloadRecipe = mongoose.model('userDownloadRecipe', userDownloadSchema)
module.exports = userDownloadRecipe