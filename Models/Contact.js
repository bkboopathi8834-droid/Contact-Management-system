import mongoose from "mongoose";
const UserSchema = new mongoose.Schema({
    name:{type: String, required: true},
    email:{type:String, required: true},
    phone:{type:Number,required:true},
    company:String,
    status:{
        type:String,
        enum:["Intrested","Follow-Up","Closed"],
        default:"Intrested"
    },
    createdAt:{type:Date,default:Date.now}
});

export default mongoose.model("Contact", UserSchema)