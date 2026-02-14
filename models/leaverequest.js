const mongoose=require("mongoose");
const User=require("./user");
const leaveSchema=mongoose.Schema({
  teacher:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
  },
  teachername:{
    type:String,
    required:true
  },
  reason:{
    type:String,
    required:true
  },
  from:{
    type:String,
    required:true
  },
  to:{
    type:String,required:true
  },
  subject:{
    type:String,
    required:true
  },
  courseCode:{
    type:String,
    required:true
  },
  status:{
    type:String,required:true,
    default:"Pending"
  },


 
})
module.exports=mongoose.model("Leave",leaveSchema);