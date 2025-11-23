const express=require('express')
const dotenv=require('dotenv')
const cors=require('cors')
const connectDB = require('./config/db')
dotenv.config()
let app=express()
app.use(cors())
app.use(express.json())

connectDB();

app.use('/api/users',require('./routes/userroutes'))

app.listen(process.env.PORT,()=>{
    console.log('server is running');
})