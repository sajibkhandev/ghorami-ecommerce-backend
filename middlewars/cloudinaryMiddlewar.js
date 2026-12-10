
const cloudinary = require('cloudinary').v2;
const fs = require('fs')
    cloudinary.config({ 
        cloud_name: 'uknm3sx3', 
        api_key: '867274398442446', 
        api_secret: 'hxgcU1p3je-crcbyPzZbJMgqJJ0' 
    });
    

const cloudinaryMiddlewar=async(filename)=>{

     const uploadResult = await cloudinary.uploader
       .upload(filename)
       .catch((error) => {
           console.log(error);
       });

       fs.unlinkSync(filename)
      return uploadResult
    
    
}
module.exports=cloudinaryMiddlewar