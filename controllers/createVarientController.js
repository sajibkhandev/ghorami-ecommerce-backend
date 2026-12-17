const Varient = require('../models/varientSchema')
const cloudinaryMiddlewar = require('../middlewars/cloudinaryMiddlewar')


const createVarientController = async (req, res) => {
    let { name, image, saleprice, regularprice} = req.body

    // console.log(req.file.path);
   let imageUrl =await cloudinaryMiddlewar(req.file.path)
  //  console.log(imageUrl.secure_url);
   
    


  let existingVarient = await Varient.find({name:name})

  if(existingVarient.length>0){
    res.send({error:"Varient Existed"})
  }else{
     let varient = new Varient({
        name, 
        image:imageUrl.secure_url, 
        saleprice, 
        regularprice, 

    })
    varient.save()
    res.send({success:"Varient Created"})
  }

}

module.exports = createVarientController