const express=require('express')
const userController=require('../controllers/userController')
const router= new express.Router()


//register
router.post('/register',userController.registerController)

//register
router.post('/login',userController.loginController)

module.exports= router