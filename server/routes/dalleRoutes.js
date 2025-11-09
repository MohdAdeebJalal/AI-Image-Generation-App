import express  from "express";
import * as dotenv from  'dotenv';
import { createError} from '../error.js';
import { Configuration , OpenAIApi } from 'openai';

dotenv.config();
const router = express.Router();
router.route('/').get((req,res) => {
    res.send("welocome to Dalle - 3")
})

router.route('/').post(async (req,res)=>{
    try {
        const { prompt } = req.body;
        const response =  await fetch('https://api.openai.com/v1/images/generations',{
            method: 'POST',
            headers:{
                Authorization : `Bearer ${process.env.OPENAI_API_KEY}`,
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify({
                "model": "dall-e-3", 
                "prompt": "white cat near the sea",
                "n": 1,
                "size": "1024x1024",
                "response_format": "b64_json",
            })
        })
        const generatedImage = response.data.data[0].b64_json;
        return res.status(200).json({ photo : generatedImage });
        // const generatedImage = await response.json();
        console.log(generatedImage)
    } catch (error) {
        console.log(error)
        
    }
})


export default router;