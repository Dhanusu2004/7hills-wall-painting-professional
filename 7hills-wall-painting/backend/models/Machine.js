const mongoose=require("mongoose");
const machineSchema=new mongoose.Schema({
 name:{type:String,required:true,trim:true},
 description:{type:String,trim:true},
 price:{type:String,trim:true},
 image:{type:String,default:""}
},{timestamps:true});
module.exports=mongoose.model("Machine",machineSchema,"machines");
