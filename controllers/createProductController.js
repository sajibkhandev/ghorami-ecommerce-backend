const Product = require('../models/productSchema')

const createProductController = async (req, res) => {
    let { name, descripation, image, saleprice, regularprice, slug } = req.body

    // console.log(req.file.originalname);
    


  let existingProduct = await Product.find({name:name})

  if(existingProduct.length>0){
    res.send({error:"Product Existed"})
  }else{
     let product = new Product({
        name, 
        descripation, 
        image:`http://localhost:5000/uploads/${req.file.originalname}`, 
        saleprice, 
        regularprice, 
        slug

    })
    product.save()
    res.send({success:"Product Created"})
  }

  
  



}

module.exports = createProductController