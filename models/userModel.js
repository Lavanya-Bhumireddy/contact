const mongoose= require("mongoose");
const userSchema=mongoose.Schema({
   username:{
    type:String,
    required:[true,"Username"]
   },
   email:{
    type:String,
    required:[true,"email is mandatory"],
    unique:true,
   },
   password:{
    type:String,
    required:[true,"user password is mandatory"]
   },
},{timestamps:true});

module.exports=mongoose.model("User",userSchema);