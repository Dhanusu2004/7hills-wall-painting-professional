const express=require("express");
const Enquiry=require("../models/Enquiry");
const auth=require("../middleware/auth");
const router=express.Router();

router.post("/",async(req,res)=>{
 try{
  const {name,phone,email,message}=req.body||{};
  if(typeof name!=="string"||!name.trim()||typeof phone!=="string"||!phone.trim())return res.status(400).json({message:"Name and phone are required."});
  const enquiry=await Enquiry.create({
   name:name.trim(),
   phone:phone.trim(),
   email:typeof email==="string"?email:undefined,
   message:typeof message==="string"?message:undefined
  });
  console.info(`Enquiry saved with id ${enquiry._id}.`);
  res.status(201).json({message:"Enquiry saved.",enquiry});
 }catch(error){
  console.error("Failed to save enquiry:",error);
  res.status(500).json({message:"Failed to save enquiry."});
 }
});
router.get("/",auth,async(_req,res)=>{
 try{res.json(await Enquiry.find().sort({createdAt:-1}));}
 catch(error){console.error("Failed to fetch enquiries:",error);res.status(500).json({message:"Failed to fetch enquiries."});}
});
router.delete("/:id",auth,async(req,res)=>{
 try{
  const item=await Enquiry.findByIdAndDelete(req.params.id);
  if(!item)return res.status(404).json({message:"Enquiry not found."});
  console.info(`Enquiry deleted with id ${item._id}.`);
  res.json({message:"Enquiry deleted."});
 }catch(error){console.error("Failed to delete enquiry:",error);res.status(500).json({message:"Could not delete enquiry."});}
});
module.exports=router;
