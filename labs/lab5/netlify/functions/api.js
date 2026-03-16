import express from "express";
import serverless from "serverless-http";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const api = express();
const router = express.Router();

const API_KEY = process.env.RECIPE_API_KEY;

router.get("/recipes", async (req, res) => {
    const ingredient = req.query.ingredient;

    if(!ingredient){
        return res.status(400).json({error: "Ingredient required"});
    }
     try{
        const response = await fetch(`https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredient}&number=2&apiKey=${API_KEY}`
        );
        const data = await response.json();
        res.json(data);
     }catch(error){
        res.status(500).json({error: "Server error"});
     }   
    });
api.use("/api/", router);
export const handler = serverless(api);