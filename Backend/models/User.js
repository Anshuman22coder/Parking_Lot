import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
  username:String,
  password:String,
  role:
  {
    type:String,
    enum:["ADMIN","USER"],
    default:"user"
  }
})
export default mongoose.model("User",userSchema)