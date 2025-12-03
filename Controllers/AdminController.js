const users = require('../Models/UserModel')
const testimonials = require('../Models/TestimonialModel')
const downloadRecipe = require('../Models/DownloadRecipeModel')

exports.getAllUsersController = async (req, res) => {
    console.log("Inside getAllUsersController");

    try {
        const result = await users.find({ userType: "User" })
        res.status(200).json(result)


    } catch (err) {
        res.status(400).json(err)
    }

}

exports.downloadHistoryController = async (req, res) => {
    console.log("Inside downloadHistoryController");
    try {
        const result = await downloadRecipe.find()
        res.status(200).json(result)


    } catch (err) {
        res.status(400).json(err)
    }


}

exports.getAllFeedbackController = async (req, res) => {
    console.log("Inside getAllFeedbackController");

    try {
        const result=await testimonials.find()
        res.status(200).json(result)
        

    } catch (err) {
        res.status(400).json(err)
    }

}



