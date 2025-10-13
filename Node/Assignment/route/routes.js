const express =require('express')
const route=express.Router();
const {SessionCreate}=require('../controller/Booking');

route.post('/book',SessionCreate);

module.exports=route;