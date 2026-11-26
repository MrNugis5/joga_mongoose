const mongoose = require("mongoose");

const connectToDatabase = async () =>{
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI is not set in .env");
    }

    await mongoose.connect(uri);
    console.log("connected")
} 

module.exports = connectToDatabase