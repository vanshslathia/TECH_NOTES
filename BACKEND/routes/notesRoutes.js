const express = require('express')
const router = express.Router()
const notesControllers = require('../controllers/notesControllers')

router.route('/')
    .get(notesControllers.getAllNotes)//read
    .post(notesControllers.createNewNotes)//create
    .patch(notesControllers.updateNotes)//update
    .delete(notesControllers.deleteNotes)//delete

module.exports = router