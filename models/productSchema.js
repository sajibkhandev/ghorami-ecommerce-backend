const mongoose =require('mongoose')
const { Schema } = mongoose

const productSchema = new Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    descripation:{
        type:String,
        
    },
    image:{
        type:String,
        // required:true,
        
    },
    
    regularprice:{
        type:String,
        required:true,
        
    },
    saleprice:{ 
        type:String,
        
    },
    slug:{ 
        type:String,
        required:true,
        
    },
    

})

module.exports=mongoose.model("Product",productSchema)