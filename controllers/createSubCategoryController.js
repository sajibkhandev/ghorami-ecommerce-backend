const SubCategory = require('../models/subcategorySchema')

const createSubCategoryController = async (req, res) => {
    let { subcategoryname, subcategoryowerid, categoryid } = req.body

    let existingSubcategory = await SubCategory.find({ subcategoryname: subcategoryname })

    if (existingSubcategory.length > 0) {
        res.send({ error: "SubCategory Existed" })
    } else {

        let subcategory = new SubCategory({
            subcategoryname,
            subcategoryowerid,
            categoryid

        })
        subcategory.save()
        res.send({success:"SubCategory Created"})
    }




}

module.exports = createSubCategoryController