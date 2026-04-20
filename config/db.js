const mongoose = require("mongoose");

const connectDB = async()=>{
  try {
   await mongoose.connect(process.env.MONGO_URL);
   console.log("mongo connect"); 
  } catch (error) {
    console.log("mongo not connect",error.message);
    process.exit(1); // app band ho jaye agar DB connect na ho
  }
}
module.exports = connectDB;