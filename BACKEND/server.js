require ('dotenv').config()
const express = require('express')
// import kra liya  express ko 
const app = express()
const path = require('path')
const {logger}=require('./middleware/logger')
const errorHandler=require('./middleware/errorHandler')
const cookieParser = require('cookie-parser')
const PORT = process.env.PORT || 3500//konsa port dena h server ko env mai hoga or else 3500
const cors=require('cors');
const corsOptions = require('./config/corsOption')
const connectDB=require('./config/dbConn')
const mongoose=require('mongoose')
const {logEvents}=require('./middleware/logger')

const { configDotenv } = require('dotenv')
const { connect } = require('./routes/root')

console.log(process.env.NODE_env)

connectDB()

app.use(logger)

app.use(cors(corsOptions))
 
//express.json
//ability to process json 

app.use(express.json())


app.use(express.static('public'))
//built in middleware
// look inside the folder u r in
//here we r telling like look our static files like css or images that we will use 





app.use('/',require('./routes/root'))
app.use('/users',require('./routes/userRoutes'))//go to that route-> then all crud methods there -> then that handle by controllers
app.use('/notes',require('./routes/notesRoutes.js'))

// handle 404 page 
app.use((req,res)=>{
    res.status(404)
    if(req.accepts('html')){
        res.sendFile(path.join(__dirname,'views','404.html'))
    }else if(req.accepts('json')){
        res.json({message:'404 not found'})
    }else{
        res.type('txt').send('404 not found')
    }
})

app.use(errorHandler)


//listen check 
mongoose.connection.once('open',()=>{
    console.log("MongoDB connected")
    app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`)
})
})

mongoose.connection.on('error',err=>{
    console.log(err)
    logEvents(`${err.no}: ${err.code}\t${err.syscall}\t${err.hostname}`, 'mongoErrLog.log')

})

