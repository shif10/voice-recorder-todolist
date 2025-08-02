import dotenv from "dotenv"
import mongoose from "mongoose"
import express from "express"
import router from "./routes/noteRoutes.js"
import cors from "cors"
const app=express()


app.use(express.json())
dotenv.config()
app.use(cors())
mongoose.connect(process.env.MONGO_URI).then((result) => {
    console.log("database connected")
}).catch((err) => {
    console.log(err,"the err")
});

app.use("/api/notes",router)
const PORT=process.env.PORT||4000
app.listen(PORT,()=>{
    console.log(`connected on ${PORT}`)
})