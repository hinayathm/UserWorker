import mongoose, { Schema } from "mongoose";

const applicationSchema = new mongoose.Schema({
 
   date: {
      type: String,
      default: "",
    },

    workerid:{type:Schema.Types.ObjectId,ref:"WORKER"},
    userid:{type:Schema.Types.ObjectId,ref:"USER"},
    time:{
        type:String,
        default:"",
    },
     place: {
      type: String,
    },
     status: {
      type: String,
      default: "Pending"
    },
    description:{
      type:String,
      default:"",
    },


},
{ timestamps: true },

);

const APPLICATION = mongoose.model("APPLICATION", applicationSchema);

export default APPLICATION;