const express = require('express')
const router = express.Router()
const path = require('path')


//This is a regex pattern to match multiple routes.
// ^/$	Matches the root URL → /
// `	`
// /index	Matches /index
// (.html)?	.html is optional
router.get(/^\/$|\/index(\.html)?$/, (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'index.html'))
})
//simpler version
// router.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, '..', 'views', 'index.html'))
// })

module.exports = router