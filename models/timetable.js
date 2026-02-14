// const mongoose = require("mongoose");
// const { Schema } = mongoose;

// const timetableSchema = new Schema({
//   teacher: {
//     type: Schema.Types.ObjectId,
//     ref: "User",
//     required: true,
//     unique: true,
//   },
//   monday: {
//     type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
//   },
//   adjustmentpossiblemonday:{
//     type:Array,
//     default:[1,2,3,4,5,6,7,8]
//   },
//   tuesday: {
//     type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
//   },
//   adjustmentpossibletuesday:{
//     type:Array,
//     default:[1,2,3,4,5,6,7,8]
//   },
//   wednesday: {
//     type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
  
//   },
//   adjustmentpossiblewednesday:{
//     type:Array,
//     default:[1,2,3,4,5,6,7,8]
//   },
//   thursday: {
//     type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
   
//   },
//   adjustmentpossiblethursday:{
//     type:Array,
//     default:[1,2,3,4,5,6,7,8]
//   },
//   friday: {
//     type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
  
//   },
//   adjustmentpossiblefriday:{
//     type:Array,
//     default:[1,2,3,4,5,6,7,8]
//   },
//   saturday: {
//     type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
    
//   },adjustmentpossiblesaturday:{
//     type:Array,
//     default:[1,2,3,4,5,6,7,8]
//   },
// });

// module.exports = mongoose.model("Timetable", timetableSchema);
const mongoose = require("mongoose");
const { Schema } = mongoose;

const timetableSchema = new Schema({
  teacher: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  monday: {
    type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
  },

  tuesday: {
    type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
  },
 
  wednesday: {
    type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
  
  },
  thursday: {
    type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
   
  },
  friday: {
    type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
  
  },
  saturday: {
    type: [ { type: Schema.Types.ObjectId, ref: "Lecture" } ],
    
  }
});

module.exports = mongoose.model("Timetable", timetableSchema);
