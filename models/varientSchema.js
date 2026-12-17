const mongoose =require('mongoose')
const { Schema } = mongoose

const varientSchema = new Schema({
    name:{
        type:String,
        required:true,
       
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
   
    

})

module.exports=mongoose.model("Varient",varientSchema)