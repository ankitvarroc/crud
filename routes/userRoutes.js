const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");
const bcrypt = require("bcrypt");
const User = require("../model/userModel");
const Joi = require("joi");


const schema = Joi.object({
  name:Joi.string().min(2).required(),
  email:Joi.string().email().required(),
  password:Joi.string().min(6).required()

});

router.post("/signup", async(req, res) =>{
  const{ name, email, password } = req.body;
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ msg: error.details[0].message });
    
  const hashed = await bcrypt.hash(password,10);
  const user = await User.create({name,email,password:hashed});

  //res.json(user);
  res.json({ id: user._id, email: user.email });

});




router.post("/login", async(req, res) =>{
  const{  email, password } = req.body;
 
  const user  = await User.findOne({email});
  if(!user){
    return res.status(400).json({msg:"user not found"});
  }

  const isMatch = await bcrypt.compare(password,user.password);
  if(!isMatch){
    return res.status(400).json({msg:"wrong password"});
  }
  
  const token = jwt.sign({id: user._id,role: user.role},process.env.JWT_SECRET,{expiresIn:"1d"});
  res.json({token });

});

router.get("/",async(req,res)=>{
  const user = await User.find();
  res.json(user);
});

router.get("/admin", auth("admin"), (req, res) => {
  res.send("Admin panel");
});

router.put("/:id",async(req,res)=>{
  const user = await User.findByIdAndUpdate(req.params.id,req.body);
  res.json(user);
});

router.delete("/:id",async(req,res)=>{
  const user = await User.findByIdAndDelete(req.params.id);
  res.json({msg:"deleted"});
});
module.exports = router;