const express=require('express')
const userController=require('../controllers/userController')
const router=new express.Router()
console.log(userController);
console.log(userController.registerController);

//register
router.post('/register',userController.registerController)

module.exports=router