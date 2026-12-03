import type { Request, Response } from "express";
import * as queries from "../db/queries";    // ovako dobijes pristup svim napravljenim querijima preko varijable queries
import { getAuth } from "@clerk/express";

export async function syncUser(req:Request, res:Response) {
    try {
        const {userId} = getAuth(req)   // getAuth iz Clerk-a ti daje userId i email ako je korisnik ulogovan, a to ce se koristiti za sync sa bazom
        
        if(!userId) 
            return res.status(401).json({error:"Unauthorized!"})
        
        const {email, name, imageUrl} = req.body;   

        if(!email || !name || !imageUrl){
            return res.status(400).json({error: "Email, name , and imageUrl are required!"});
        }

        const user = await queries.upsertUser({
            id:userId,
            email:email,       
            name:name,
            imageUrl:imageUrl 
        });
        res.status(200).json(user);  
        
    } catch (error) {
        console.error("Error syncing user: " + error);
        res.status(500).json({error:"Failed to sync user"});
    }
}