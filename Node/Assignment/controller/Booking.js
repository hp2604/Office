const session=require('../model/Booking');

exports.SessionCreate=async(req,res)=>{
    try {
        const sessionId = Math.random().toString(); 
        const{userId,paymentType,status,createdAt}=req.body;
        const response=await session.create({userId,sessionId,paymentType,status,createdAt});
        res.status(200).json({
            message:'Session Booked '
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:"Internal Server Error"
        })
        
    }

}