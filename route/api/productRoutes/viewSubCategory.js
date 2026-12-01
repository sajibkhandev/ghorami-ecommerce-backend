const express = require('express')
const _ = express.Router()
const viewSubCategoryController = require('../../../controllers/viewSubCategoryController')




_.get('/viewsubcategory', viewSubCategoryController)

module.exports=_