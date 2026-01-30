const express = require("express")
const connectDb = require("./config/dbConnection")
const userRouter = require("./routes/userRouter")
const courseRouter = require("./routes/courseRoutes")
const cors = require('cors')
const enqrouter = require("./routes/enquiryRoutes")
require('dotenv').config()


const app = express()

app.get("/",(req, res)=>{
    res.json("server started")
})


//connectdb

connectDb()
app.use(cors({
    origin:(process.env.FRONTENT_URL)
}))
app.use(express.json())




app.use("/user",userRouter)
app.use("/course",courseRouter)
app.use("/enquiry",enqrouter)

app.listen(process.env.PORT,()=>{
     console.log(`server start at port ${process.env.PORT} `);
     
})