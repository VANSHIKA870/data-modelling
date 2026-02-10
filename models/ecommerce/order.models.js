import mongoose from'mongoose'

const orderitemSchema=new mongoose.Schema({
  productid:{
    type:mongoose.Schema.Types.ObjctId,
    ref:'product',
  },
  quantity:{
    type:Number,
    requied:true,
    default:0,
  },
})

const orderSchema=new mongoose.Schema({

  orderprice:{
    type:Number,
    required:true,
  },
  orderitem:{
    type:[orderitemSchema]

  },
  address:{
    type:String,
    required:true,
  },
  status:{
    type:String,
    enum:['shipping','cancelled','delivered'],
    default:'pending,'

  },
},{timestamps:true})


export const order=("order", orderSchema)