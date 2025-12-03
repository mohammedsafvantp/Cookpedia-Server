const userDownloadRecipe = require('../Models/UserDownloadRecipeModel')
const downloadRecipe = require('../Models/DownloadRecipeModel')

exports.downloadRecipeController = async (req, res) => {
    console.log("Inside DownloadRecipeController");
    const userId = req.userId
    const { recipe_id } = req.params
    const { name, image, cuisine } = req.body

    console.log(userId, recipe_id, name, image, cuisine);


    try {
        const existingUserRecipe = await userDownloadRecipe.findOne({ recipe_id, userId })
        const existingRecipe = await downloadRecipe.findOne({ recipe_id })
        if (!existingUserRecipe) {
            const result = new userDownloadRecipe({ recipe_id, recipe_name: name, recipe_image: image, userId })
            await result.save()
        }
        if (existingRecipe) {
            existingRecipe.count++
            await existingRecipe.save()
            res.status(200).json(existingRecipe)
        }
        else {
            const result = new downloadRecipe({ recipe_id, recipe_name: name, recipe_cuisine: cuisine, count: 1 })
            await result.save()
            res.status(200).json(result)
        }



    } catch (err) {
        res.status(401).json(err)
    }

}

exports.getUserDownloadRecipeController = async (req, res) => {
    console.log("Inside getUserDownloadRecipeController");
    const userId = req.userId



    try {
        const result = await userDownloadRecipe.find({ userId })
        res.status(200).json(result)

    } catch (err) {
        res.status(401).json(err)
    }

}