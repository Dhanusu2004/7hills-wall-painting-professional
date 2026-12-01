const express=require("express");
const Enquiry=require("../models/Enquiry");
const auth=require("../middleware/auth");
const router=express.Router();

router.post("/",async(req,res)=>{
 try{const {name,phone,email,message}=req.body;if(!name?.trim()||!phone?.trim())return res.status(400).json({message:"Name and phone are required."});const enquiry=await Enquiry.create({name,phone,email,message});res.status(201).json({message:"Enquiry saved.",enquiry});}
 catch{res.status(500).json({message:"Failed to save enquiry."});}
});
router.get("/",auth,async(_req,res)=>{try{res.json(await Enquiry.find().sort({createdAt:-1}));}catch{res.status(500).json({message:"Failed to fetch enquiries."});}});
router.delete("/:id",auth,async(req,res)=>{try{const item=await Enquiry.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:"Enquiry not found."});res.json({message:"Enquiry deleted."});}catch{res.status(500).json({message:"Could not delete enquiry."});}});
module.exports=router;
