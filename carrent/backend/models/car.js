import mongoose from "mongoose";
const carSchema=new mongoose.Schema({
    owner:{type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true},
    brand:{type:String,
        required:true},
    model:String,
    image:{type:String,
        required:true},
        year:Number,
        category:String,
        seating_capacity:Number,
       fuel_type:String,
       transmission:String,
       priceperDay:Number,
       pricePerDay:Number,
       location:String,
       description:String,
       displayOrder:Number,
       isAvailable:{
        type:Boolean,
        default:true
       }
                
    
},{timestamps:true})

carSchema.set("toJSON", {
    transform: (_doc, ret) => {
        ret.priceperDay = ret.priceperDay || ret.pricePerDay || 0;
        ret.pricePerDay = ret.priceperDay;
        return ret;
    }
});

const Car=mongoose.model("Car",carSchema)
export default Car
