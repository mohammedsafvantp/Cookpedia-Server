const saved_recipes = require('../Models/SavedRecipeModel')

exports.saveRecipeController = async (req, res) => {
    console.log("Inside saveRecipeController");
    const { name, image } = req.body
    const userId = req.userId
    const { recipe_id } = req.params
    console.log(`${userId} User Id`);
    console.log(`${recipe_id} Recipe Id`);
    console.log(name, image);




    try {
        const existingRecipe = await saved_recipes.findOne({ recipe_id, userId })
        console.log(existingRecipe);

        if (existingRecipe) {
            res.status(406).json("Recipe Already Added!!!!")
        }
        else {
            const result = new saved_recipes({ recipe_id, userId, name, image })
            await result.save()
            console.log(result);

            res.status(200).json(result)
        }


    }
    catch (err) {
        res.status(401).json(err)

    }


}


exports.getSavedRecipeController=async(req,res)=>{
    console.log("Inside getSavedRecipeController");
    const userId=req.userId
    try{
        const result=await saved_recipes.find({userId})
        res.status(200).json(result)

    }
    catch(err){
        res.status(401).json(err)
    }
    
}