const express=require("express");
const multer=require("multer");
const path=require("path");
const fs=require("fs");
const Machine=require("../models/Machine");
const auth=require("../middleware/auth");
const router=express.Router();

const uploadDir=path.join(__dirname,"..","uploads");
fs.mkdirSync(uploadDir,{recursive:true});
const storage=multer.diskStorage({
 destination:(_req,_file,cb)=>cb(null,uploadDir),
 filename:(_req,file,cb)=>cb(null,`${Date.now()}-${Math.round(Math.random()*1e9)}${path.extname(file.originalname).toLowerCase()}`)
});
const upload=multer({storage,limits:{fileSize:5*1024*1024},fileFilter:(_req,file,cb)=>{
 const ok=["image/jpeg","image/png","image/webp"].includes(file.mimetype);
 cb(ok?null:new Error("Only JPG, PNG and WebP images are allowed."),ok);
}});

router.get("/",async(_req,res)=>{try{res.json(await Machine.find().sort({createdAt:-1}));}catch{res.status(500).json({message:"Could not fetch machines."});}});
router.post("/",auth,upload.single("image"),async(req,res)=>{
 try{const item=await Machine.create({...req.body,image:req.file?`/uploads/${req.file.filename}`:""});res.status(201).json(item);}
 catch{res.status(400).json({message:"Could not create machine. Check the required fields."});}
});
router.put("/:id",auth,upload.single("image"),async(req,res)=>{
 try{const updates={...req.body};if(req.file)updates.image=`/uploads/${req.file.filename}`;const item=await Machine.findByIdAndUpdate(req.params.id,updates,{new:true,runValidators:true});if(!item)return res.status(404).json({message:"Machine not found."});res.json(item);}
 catch{res.status(400).json({message:"Could not update machine."});}
});
router.delete("/:id",auth,async(req,res)=>{
 try{const item=await Machine.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:"Machine not found."});if(item.image){const file=path.join(__dirname,"..",item.image.replace(/^\/uploads\//,"uploads/"));fs.promises.unlink(file).catch(()=>{});}res.json({message:"Machine deleted."});}
 catch{res.status(500).json({message:"Could not delete machine."});}
});
module.exports=router;
