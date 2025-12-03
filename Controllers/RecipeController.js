const recipes = require('../Models/RecipeModel')
const saved_recipes = require('../Models/SavedRecipeModel')

exports.ViewAllRecipeController = async (req, res) => {
    console.log("Inside ViewAllRecipeController");
    try {
        const result = await recipes.find()
        if (result) {
            res.status(200).json(result)
        }
        else {
            res.status(404).json("No Recipes Found")
        }



    } catch (err) {
        res.status(401).json(err)

    }

}

exports.viewRecipeController = async (req, res) => {
    console.log("Inside View Recipe Controller");
    const { id } = req.params
    try {
        const result = await recipes.findById({ _id: id })
        res.status(200).json(result)

    } catch (err) {
        res.status(401).json(err)
    }



}


exports.getRelatedRecipeController = async (req, res) => {
    console.log("Inside getRelatedRecipeController");

    const cuisine = req.query.cuisine
    try {
        const result = await recipes.find({ cuisine })
        res.status(200).json(result)

    }
    catch (err) {
        res.status(401).json(err)
    }

}


exports.addRecipeController = async (req, res) => {
    console.log("Inside addRecipeController");
    console.log(req.body);

    const { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType } = req.body

    try {
        const existingRecipe = await recipes.findOne({ name })
        if (existingRecipe) {
            res.status(409).json("Sorry , This Recipe Already Exists")
        }
        else {
            const result = new recipes({ name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType })
            await result.save()
            res.status(200).json(result)
        }

    }
    catch (err) {
        res.status(400).json(err)
    }

}


exports.editRecipeController = async (req, res) => {
    console.log("Inside EditRecipeController");

    const { id } = req.params
    const { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType } = req.body

    try {
        const result = await recipes.findByIdAndUpdate({ _id: id }, { name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType }, { new: true })
        res.status(200).json(result)


    }
    catch (err) {
        res.status(400).json(err)
    }

}

exports.deleteRecipeController = async (req, res) => {
    console.log("Inside DeleteRecipeController");

    const { id } = req.params
    console.log(req.params);
    
    try {
        const result = await recipes.findByIdAndDelete({ _id: id }, { new: true })
        res.status(200).json(result)
        

    }
    catch (err) {
        res.status(400).json(err)
    }

}