import mongoose from "mongoose";
const bookingSchema=new mongoose.Schema({
    car:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Car",
        required:true
    },
    user:{
         type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    pickupDate:{
        type:String,
        required:true
    },
    returnDate:{
         type:String,
        required:true

    },
    totalPrice:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        enum:["pending","confirmed","cancelled","completed"],
        default:"confirmed"
    },
    payment:{
        type:String,
        default:"offline"
    },
    paymentMethod:{
        type:String,
        enum:["cash","online"],
        default:"cash"
    },
    paymentStatus:{
        type:String,
        enum:["pending","paid","failed"],
        default:"pending"
    },
    paymentOrderId:String,
    paymentId:String,
    paymentSignature:String
},{timestamps:true})

bookingSchema.set("toJSON", {
    virtuals: true,
    transform: (_doc, ret) => {
        ret.price = ret.totalPrice;
        return ret;
    }
});

const Booking=mongoose.model("Booking",bookingSchema)
export default Booking 
