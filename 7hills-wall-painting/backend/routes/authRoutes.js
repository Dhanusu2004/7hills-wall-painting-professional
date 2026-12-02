const express=require("express");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");
const auth=require("../middleware/auth");
const router=express.Router();

router.post("/login",async(req,res)=>{
 const {email,password}=req.body||{};
 const adminEmail=process.env.ADMIN_EMAIL;
 const adminHash=process.env.ADMIN_PASSWORD_HASH;
 const configuredPassword=process.env.ADMIN_PASSWORD;
 if(typeof email!=="string"||typeof password!=="string")return res.status(401).json({message:"Invalid email or password."});
 try{
  const emailOk=email.toLowerCase()===adminEmail.toLowerCase();
  const passwordOk=adminHash?await bcrypt.compare(password,adminHash):password===configuredPassword;
  if(!emailOk||!passwordOk)return res.status(401).json({message:"Invalid email or password."});
  const token=jwt.sign({email:adminEmail,role:"admin"},process.env.JWT_SECRET,{expiresIn:"8h"});
  res.json({token,user:{email:adminEmail,role:"admin"}});
 }catch(error){
  console.error("Admin login failed:",error);
  res.status(500).json({message:"Could not complete admin login."});
 }
});
router.get("/me",auth,(req,res)=>res.json({user:req.admin}));
module.exports=router;
