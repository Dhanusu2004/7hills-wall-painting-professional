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
 const error=ok?null:Object.assign(new Error("Only JPG, PNG and WebP images are allowed."),{status:400});
 cb(error,ok);
}});

router.get("/",async(_req,res)=>{try{res.json(await Machine.find().sort({createdAt:-1}));}catch(error){console.error("Failed to fetch machines:",error);res.status(500).json({message:"Could not fetch machines."});}});
router.post("/",auth,upload.single("image"),async(req,res)=>{
 try{const item=await Machine.create({...req.body,image:req.file?`/uploads/${req.file.filename}`:""});console.info(`Machine saved with id ${item._id}.`);res.status(201).json(item);}
 catch(error){console.error("Failed to create machine:",error);res.status(400).json({message:"Could not create machine. Check the required fields."});}
});
router.put("/:id",auth,upload.single("image"),async(req,res)=>{
 try{const updates={...req.body};if(req.file)updates.image=`/uploads/${req.file.filename}`;const item=await Machine.findByIdAndUpdate(req.params.id,updates,{new:true,runValidators:true});if(!item)return res.status(404).json({message:"Machine not found."});console.info(`Machine updated with id ${item._id}.`);res.json(item);}
 catch(error){console.error("Failed to update machine:",error);res.status(400).json({message:"Could not update machine."});}
});
router.delete("/:id",auth,async(req,res)=>{
 try{
  const item=await Machine.findByIdAndDelete(req.params.id);
  if(!item)return res.status(404).json({message:"Machine not found."});
  console.info(`Machine deleted with id ${item._id}.`);
  if(item.image?.startsWith("/uploads/")){
   const filename=path.basename(item.image);
   try{await fs.promises.unlink(path.join(uploadDir,filename));}
   catch(error){if(error.code!=="ENOENT")console.error("Failed to remove machine image:",error);}
  }
  res.json({message:"Machine deleted."});
 }catch(error){console.error("Failed to delete machine:",error);res.status(500).json({message:"Could not delete machine."});}
});
module.exports=router;
