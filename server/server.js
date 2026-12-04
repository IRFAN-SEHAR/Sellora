import express from "express"
import dotenv from "dotenv"
import path from "path"
import bodyParser , {urlencoded} from "body-parser"
import cors from "cors"
import session from "express-session"
import passport from "passport"
import { Strategy } from "passport-local"
import GoogleStrategy from "passport-google-oauth20"
import multer from "multer"
import bcrypt , {hash , hashSync} from "bcrypt"
import { fileURLToPath } from "url"
import pg from "pg"
import pool from "./config/db.js"
const app = express();
app.use(express.json());
const port = 3000;
app.get("/test" , async(req,res)=>{
    try {
        const result = await pool.query("SELECT NOW()");
        res.status(200).json({
            message: "database connected successfully!",
            time: result.rows[0].now
        });
    } catch (error) {
        console.error("databse error:", error.messsage);
        res.status(500).json({
            message: "database connection failled!"
        })
    }
})
app.listen(port , "0.0.0.0" , ()=>{
    console.log(`this app is listening on ${port}`);
});

