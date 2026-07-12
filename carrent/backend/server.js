import express from "express"
import 'dotenv/config'
import path from "path"
import { fileURLToPath } from "url"
import ConnectDB from "./config/db.js"
import cors from "cors"
import session from "express-session"
import userRoutes from "./routes/userRoutes.js"
import carRoutes from "./routes/carRoutes.js"
import bookingRoutes from "./routes/bookingRoutes.js"
import ownerRoutes from "./routes/ownerRoutes.js"
import paymentRoutes from "./routes/paymentRoutes.js"
import { seedDefaultData } from "./data/seedData.js"


const app=express()
const PORT=process.env.PORT || 5001
const __filename=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)
const allowedOrigins=(process.env.CLIENT_URL || "http://localhost:5174")
    .split(",")
    .map(origin=>origin.trim())
const useSession=process.env.NODE_ENV!=="production" || process.env.ENABLE_SESSION==="true"

app.use(cors({
    origin:(origin,callback)=>{
        if(!origin || allowedOrigins.includes(origin)){
            return callback(null,true)
        }
        callback(new Error("Not allowed by CORS"))
    },
    credentials:true
}))
app.use(express.json({limit:"8mb"}))
if(useSession){
    app.use(session({
        secret:process.env.JWT_SECRET || "car-rent-dev-secret",
        resave:false,
        saveUninitialized:false,
        cookie:{
            httpOnly:true,
            sameSite:process.env.NODE_ENV==="production" ? "none" : "lax",
            secure:process.env.NODE_ENV==="production",
            maxAge:1*24*60*60*1000
        }
    }))
}
app.use("/api/auth",userRoutes)
app.use("/api/cars",carRoutes)
app.use("/api/bookings",bookingRoutes)
app.use("/api/owner",ownerRoutes)
app.use("/api/payments",paymentRoutes)
app.get("/api/health",(_req,res)=>{
    res.json({message:"CarRent API is running"})
})

const frontendDist=path.join(__dirname,"../frontend/dist")
if(process.env.NODE_ENV==="production"){
    app.use(express.static(frontendDist))
    app.use((req,res,next)=>{
        if(req.path.startsWith("/api")){
            return next()
        }
        res.sendFile(path.join(frontendDist,"index.html"))
    })
}else{
    app.get("/",(_req,res)=>{
        res.json({message:"CarRent API is running"})
    })
}

await ConnectDB()
if(process.env.SEED_DEFAULT_DATA !== "false"){
    await seedDefaultData()
}

app.listen(PORT,()=>{console.log(`server is running on http://localhost:${PORT}`)})
