const mongoose = require('mongoose')


const userSchema = new mongoose.Schema({
    name:{
        type : String,
        min:3,
        max:10,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    
    password:{
        type:String,
        reqired:true
    },
    profilrpic:{
         type:String,
         default:"https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
    },
    role:{
        type:String,
        enum:["admin","user"],
        default:"user"
    },
    phoneNumber:{
        type:Number,
        required:true
        
    }
},{timestamps:true})

 const userModel = new mongoose.model("User",userSchema)
 module.exports = userModel

