import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import ContactRoute from './Routes/ContactRoute.js';


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/contact',ContactRoute);

app.get('/',(req,res)=>{
    res.send("Server is working Good!")
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("DB Connected!")
    app.listen(5000,()=> console.log(`server is running on ${process.env.PORT}`))
})
.catch((err)=> console.log(err))