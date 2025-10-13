const mongoose=require('mongoose');
require('dotenv').config;
 const DbConnect =  ()=>{
 mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("Database connected");
    }).catch(err=>{
        console.log(err);
        console.log("Database is not connected ");
        process.exit(1);
    })
}
module.exports=DbConnect;