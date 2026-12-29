const express = require('express')
const _ = express.Router()

const createDiscountController = require('../../../controllers/createDiscountController')





_.post('/creatediscount', createDiscountController )

module.exports=_