const Product = require('../models/productSchema')
const cloudinaryMiddlewar = require('../middlewars/cloudinaryMiddlewar')


const createProductController = async (req, res) => {
    let { name, descripation, image, saleprice, regularprice, slug } = req.body

    // console.log(req.file.path);
   let imageUrl =await cloudinaryMiddlewar(req.file.path)
  //  console.log(imageUrl.secure_url);
   
    


  let existingProduct = await Product.find({name:name})

  if(existingProduct.length>0){
    res.send({error:"Product Existed"})
  }else{
     let product = new Product({
        name, 
        descripation, 
        image:imageUrl.secure_url, 
        saleprice, 
        regularprice, 
        slug

    })
    product.save()
    res.send({success:"Product Created"})
  }

  
  



}

module.exports = createProductController