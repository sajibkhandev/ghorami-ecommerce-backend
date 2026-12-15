const Product = require('../models/productSchema')

const viewProductController=async(req,res)=>{
let allproduct = await Product.find({})
 res.send(allproduct);


    

}

module.exports=viewProductController