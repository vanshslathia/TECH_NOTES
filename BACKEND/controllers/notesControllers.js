const Note = require('../models/Notes')
const User = require('../models/User')
const mongoose = require('mongoose')
const asyncHandler = require('express-async-handler')

//@desc get all notes
//@route Get/notes
//@access Private
const getAllNotes = asyncHandler(async (req, res) => {
    const notes = await Note.find().populate('user', 'username').lean()
    if (!notes?.length) {
        return res.status(400).json({ message: 'No notes found' })
    }

    // Add flat username field expected by frontend notes table.
    const notesWithUser = notes.map(note => ({
        ...note,
        username: note.user?.username
    }))

    res.json(notesWithUser)
})

//@desc create new note
//@route post/notes
//@access Private
const createNewNotes = asyncHandler(async (req, res) => {
    const { user, title, text } = req.body || {}

    //confirm data
    if (!user || !title || !text) {
        return res.status(400).json({ message: "All fields are required" })
    }

    if (!mongoose.Types.ObjectId.isValid(user)) {
        return res.status(400).json({ message: 'Invalid user id' })
    }

    //check if user exists
    const foundUser = await User.findById(user).lean().exec()
    if (!foundUser) {
        return res.status(400).json({ message: 'User not found' })
    }

    // Generate incremental ticket number without mongoose-sequence plugin.
    const lastNote = await Note.findOne().sort({ ticket: -1 }).lean().exec()
    const nextTicket = lastNote?.ticket ? lastNote.ticket + 1 : 500

    const noteObject = { user, title, text, ticket: nextTicket }
    const note = await Note.create(noteObject)

    if (note) {
        res.status(201).json({ message: `New note created` })
    } else {
        res.status(400).json({ message: 'Invalid note data received' })
    }
})

//@desc update a note
//@route patch/notes
//@access Private
const updateNotes = asyncHandler(async (req, res) => {
    const { id, user, title, text, completed } = req.body

    //confirm data
    if (!id || !user || !title || !text || typeof completed !== 'boolean') {
        return res.status(400).json({ message: "All fields are required" })
    }

    const note = await Note.findById(id).exec()

    if (!note) {
        return res.status(400).json({ message: "Note not found" })
    }

    note.user = user
    note.title = title
    note.text = text
    note.completed = completed

    const updatedNote = await note.save()

    res.json({ message: `${updatedNote.title} updated` })
})

//@desc delete a note
//@route delete/notes
//@access Private
const deleteNotes = asyncHandler(async (req, res) => {
    const { id } = req.body

    if (!id) {
        return res.status(400).json({ message: 'Note ID required' })
    }

    const note = await Note.findById(id).exec()

    if (!note) {
        return res.status(400).json({ message: 'Note not found' })
    }

    const result = await note.deleteOne()

    const reply = `Note '${note.title}' with ID ${note._id} deleted`

    res.json(reply)
})

module.exports = {
    getAllNotes,
    createNewNotes,
    updateNotes,
    deleteNotes
}
