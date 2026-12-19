//import all packages
//loads.env file contents in to process.env by default
require('dotenv').config()
const express=require('express')
const cors=require('cors')
const routes=require('./routes/allRoutes')
require('./config/db')

//create server using express package
const server=express()

//enable cors in server
server.use(cors())

//parse json to js content
server.use(express.json())

//use routes in server
server.use(routes)

//handling static file/folder
server.use('/uploads',express.static('./uploads'))

//setup a port number to run server in the internet
const PORT=process.env.PORT

//start server to listen client request to that port/available server in internet
server.listen(PORT,()=>{
    console.log("Server started");
})

//resolve API using express
server.get('/',(req,res)=>{
    res.status(200).send(`<h1>Server started and waiting for the client request</h1>`)
})

