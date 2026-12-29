const Discount = require('../models/discountSchema')

const createDiscountController = async (req, res) => {
    const { discountname, discountamount, discounttype, discountrange } = req.body
    const existingDiscount = await Discount.find({ discountname: discountname })
    if (existingDiscount.length > 0) {
        res.send({ error: "Discount Name Existed" })

    } else {
        if (discountamount > 100) {
            if (discounttype == "percentage") {
                res.send({ error: "Invalid Discount" })
            }
        } else if (discountamount > 50) {
            if (discounttype == "deliverycharge") {
                res.send({ error: "Invalid Discount" })
            }

        } else {
            let discount = new Discount({
                discountname,
                discountamount,
                discounttype,
                discountrange

            })
            discount.save()
            res.send({ success: "Discount Created" })

        }

    }




}
module.exports = createDiscountController