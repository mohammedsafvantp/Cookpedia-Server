const express = require('express')
const router = express.Router()
const RecipeController = require('../Controllers/RecipeController')
const TestimonialController = require('../Controllers/TestimonialController')
const UserController = require('../Controllers/UserController')
const SavedRecipeController = require('../Controllers/SavedRecipeController')
const downloadController = require('../Controllers/downloadController')
const adminContoller = require('../Controllers/AdminController')
const jwtMiddleWare = require('../middlewares/jwtMiddleware')


router.get('/view-all', RecipeController.ViewAllRecipeController)

router.post('/add-testimonial', TestimonialController.addTestimonialController)

router.post('/register', UserController.registerUser)

router.post('/login', UserController.loginUserController)

router.put('/update-profile', jwtMiddleWare, UserController.updateUserController)

router.get('/view-single/:id', jwtMiddleWare, RecipeController.viewRecipeController)

router.get('/view-related-recipe', jwtMiddleWare, RecipeController.getRelatedRecipeController)

router.post('/save-recipe/:recipe_id', jwtMiddleWare, SavedRecipeController.saveRecipeController)

router.get('/get-saved-recipe', jwtMiddleWare, SavedRecipeController.getSavedRecipeController)

router.post('/download-recipe/:recipe_id', jwtMiddleWare, downloadController.downloadRecipeController)

router.get('/get-downloaded-recipe', jwtMiddleWare, downloadController.getUserDownloadRecipeController)

router.get('/get-testimonial', TestimonialController.getApprovedTestimonialController)


// Admin Controllers

router.get('/view-all-users', jwtMiddleWare, adminContoller.getAllUsersController)

router.get('/view-downloads', jwtMiddleWare, adminContoller.downloadHistoryController)

router.get('/view-testimonials', jwtMiddleWare, adminContoller.getAllFeedbackController)

router.put('/update-testimonial/:id', jwtMiddleWare, TestimonialController.updateStatusController)

router.post('/add-recipe', jwtMiddleWare, RecipeController.addRecipeController)

router.put('/edit-recipe/:id',jwtMiddleWare,RecipeController.editRecipeController)

router.delete('/delete-recipe/:id',jwtMiddleWare,RecipeController.deleteRecipeController)





module.exports = router