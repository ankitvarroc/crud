const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");


dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/users",require("./routes/userRoutes"));

const PORT = process.env.PORT || 8000;
app.listen(PORT,() =>{
  console.log(`server started${PORT}`);
})