const express = require('express')
const _ = express.Router()
const viewProductController = require('../../../controllers/viewProductController')




_.get('/viewproduct', viewProductController)

module.exports=_