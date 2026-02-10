import mongosse from 'mongoose'

const categorySchema=new mongoose.Schema({
  name:{
    type:String,
    requird:true,
  },
},{timestamps:true})


export  const category=mongoose.model("category", categorySchema)