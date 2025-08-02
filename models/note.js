import mongoose from "mongoose";


const noteSChema=new mongoose.Schema({
    user:String,
    text:String,
    S3url:String,

},{timestamps:true})

const Notes=mongoose.model("Notes",noteSChema)

export default Notes