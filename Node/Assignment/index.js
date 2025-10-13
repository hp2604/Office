// import section 
require('dotenv').config();
const express =require('express')
const app=express();
const port=process.env.PORT || 4000;
const route=require('./route/routes');
const DbConnect=require('./config/DatabaseConfig');

//middleware
app.use(express.json());

//mounting Routes 
app.use('/wellness',route);

//DB Connection 
 DbConnect();

// Server Start
app.listen(port,()=>{
    console.log('Server Start');
})

// Default URL 
app.get('/',(req,res)=>{
    res.send('<h6>Welcome Wellness</h6>')
})