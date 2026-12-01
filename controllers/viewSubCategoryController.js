const SubCategory = require('../models/subcategorySchema')

const viewSubCategoryController=async(req,res)=>{
let allsubcategory = await SubCategory.find({}).populate("categoryid")
 res.send(allsubcategory);
 
 


    

}

module.exports=viewSubCategoryController