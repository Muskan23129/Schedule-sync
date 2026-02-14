let mongoose=require("mongoose");
let lectureAdjustment=mongoose.Schema({

  lecture:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Lecture",
  },
  from:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  to:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  status:{
    type:String, 
    default:"Pending"
  }
})
let LectureAdjustment=mongoose.model("LectureAdjustment",lectureAdjustment);
module.exports=LectureAdjustment;