//express insance created  
const express=require('express');
//Server  created 
const app=express();

const bodyParse=require('body-parser');
const user={
    id:'',
    name:''
}
app.use(bodyParse.json());
//server started 
app.listen(3000,()=>console.log("Sever started at 3000"));
app.get('/',(request,response)=>{
    response.send("hello Server started ");
})
app.post('/add',(req,res)=>{
    const{id,name}=req.body;
    user.id=id;
    user.name=name;
    console.log("Data submiited");
    res.send('User added');
})

app.get('/users',(request,response)=>{
    response.send(`ID ${user.id} Name ${user.name}`);
})