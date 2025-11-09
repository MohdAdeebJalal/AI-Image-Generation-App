import express, { urlencoded } from "express";
import * as dotenv from 'dotenv';
import cors from 'cors';
import connectDB from "./mongodb/connect.js";
import postRoutes from  './routes/postRoutes.js';
import dalleRoutes from './routes/dalleRoutes.js';
// import { generateImage } from "./controllers/GenerateAIImage.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit:'50mb' }));
app.use(urlencoded({extended: true}));

app.use("/api/post",postRoutes);
app.use("/api/generateImage", dalleRoutes);

app.get('/',async(req,res)=>{
    res.send("Hello Dall-E")
})

const startServer = async () =>{

    try {
      connectDB(process.env.MONGODB_URL);  
      app.listen(8080, () => console.log('Server has started on port http://localhost:8080'))
    } catch (error) {
        console.log("the error is " ,error);     
    }
    
}
startServer();