const mongoose=require('mongoose')

const BookingSchema=mongoose.Schema({
    userId:{
        type:String,
        required:true,
    },
    sessionId:{
        type:String,
        required:true,
    },
    paymentType:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        required:true,
    },
    createdAt:{
        type:Date,
        required:true
    }
});

module.exports=mongoose.model('Booking',BookingSchema);