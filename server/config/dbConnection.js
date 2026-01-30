const mongoose = require("mongoose")



const connectDb =  async() => {
    try{
       await mongoose.connect("mongodb+srv://mubashirrahman13885_db_user:w4bE9DvVlQ24aztp@cluster0.p7wpxk2.mongodb.net/?appName=Cluster0")
        console.log("db connected ");

    }
    catch(error){
        console.log(error);
        
    }
}

module.exports = connectDb