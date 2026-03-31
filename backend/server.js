import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Router from './routes.js';
dotenv.config();

const PORT = 5000;
const app = express();

app.use(express.json());
app.use(cors());
app.use("/urvashi",Router);
app.get('/',(req,res)=>{
    res.send("Hello World");
});


app.listen(PORT,()=>{
    
})