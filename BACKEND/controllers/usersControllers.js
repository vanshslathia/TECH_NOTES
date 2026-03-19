const user = require('../models/User')
const Note = require('../models/Notes')
const asyncHandler = require('express-async-handler')
const bcrypt = require('bcrypt')


//@desc get all users -> get all user 
//@route Get/users
//@access Private
const getAllUsers = asyncHandler(async (req, res) => {
    const users = await user.find().select('-password').lean()
    if (!users?.length) {
        return res.status(400).json({ message: 'no users found' })
    }
    res.json(users);
})

//@desc create new user
//@route post/users
//@access Private
const createNewUser = asyncHandler(async (req, res) => {
    const { username, password, roles } = req.body

    //confirm data
    if (!username || !password || !Array.isArray(roles) || !roles.length) {
        return res.status(400).json({ message: "All fields are required" })
    }

    //duplicate
    const duplicate = await user.findOne({ username }).lean().exec()
    if (duplicate) {
        return res.status(409).json({ message: 'Duplicate username' })
    }

    //Hash password
    const hashedPwd = await bcrypt.hash(password, 10)//salt rounds

    const userObject = { username, "password": hashedPwd, roles }
    //create and store new user
    const newUser = await user.create(userObject)

    if (newUser) {//created
        res.status(201).json({ message: `new user ${username} created` })
    } else {
        res.status(201).json({ message: 'Invalid user data received' })
    }

})



//@desc update a user
//@route patch/users
//@access Private
const updateUser = asyncHandler(async (req, res) => {
    const { id, username, roles, active, password } = req.body;

    //confirm data
    if (!id || !username || !Array.isArray(roles) || !roles.length || typeof active !== 'boolean') {
        return res.status(400).json({ message: "All fields are required" })
    }

    const foundUser = await user.findById(id).exec()

    if (!foundUser) {
        return res.status(400).json({ message: "user not found" })
    }
    //duplicate
    const duplicate = await user.findOne({ username }).lean().exec()
    //allow updates to original user
    if (duplicate && duplicate?._id.toString() !== id) {
        return res.status(409).json({ message: 'Duplicate username' })
    }
    foundUser.username = username
    foundUser.roles = roles
    foundUser.active = active

    if(password){
        //hashing the password
        foundUser.password=await bcrypt.hash(password,10) //salt rounds
    }

    const updatedUser=await foundUser.save()

    res.json({message:`${updatedUser.username} updated`})

})

//@desc delete a user
//@route patch/users
//@access Private
const deleteUser = asyncHandler(async (req, res) => {
        const{id}=req.body;

        if(!id){
            return res.status(400).json({message:'user id required'})
        }
        const notes=await Note.findOne({user:id}).lean().exec();
        if(notes){
            return res.status(400).json({message:"user has assigned notes"})
        }

        const userToDelete=await user.findById(id).exec()

        if(!userToDelete){
            return res.status(400).json({message:'user not found'})
        }

        const result=await userToDelete.deleteOne()

        const reply=`username ${userToDelete.username} with ID ${userToDelete._id} deleted`

        res.json(reply)

})

module.exports = {
    getAllUsers, createNewUser, updateUser, deleteUser
}