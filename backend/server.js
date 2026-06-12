const express=require("express");
const app=express();
const cors=require("cors")
const router=require("./router/formrouter")
const visitorRouter=require("./router/visitorRouter")
const dotenv=require("dotenv");
dotenv.config();
// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Connecton DB
const ConnectionDB=require("./config/db");
ConnectionDB();
// api's
app.use(cors());
app.use("/form",router)
app.use("/api/visitor",visitorRouter)
app.listen(process.env.PORT,()=>{console.log("The server is running")})