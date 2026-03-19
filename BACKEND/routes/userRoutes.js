const express = require('express')
const router = express.Router()
const usersControllers=require('../controllers/usersControllers') 

router.route('/')
    .get(usersControllers.getAllUsers)//read
    .post(usersControllers.createNewUser)//create
    .patch(usersControllers.updateUser)//update
    .delete(usersControllers.deleteUser)//delete

    module.exports=router