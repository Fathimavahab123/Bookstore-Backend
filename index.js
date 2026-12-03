//import all packages
//loads.env file contents in to process.env by default
require('dotenv').config()
const expres=require('express')
const cors=require('cors')

//create server using express package
const server=expres()

//enable cors in server
server.use(cors())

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

server.post('/',(req,res)=>{
    res.status(201).send("POST REQUEST")
})