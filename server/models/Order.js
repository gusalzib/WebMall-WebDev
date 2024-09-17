var mongoose = require('mongoose');
var Schema = mongoose.Schema;
// remove store_name from the ER diagram!
// payment_id so that the order can be linked to the payment
var orderScehma = new Schema({
    buyer_id: {type: String}, 
    products: [{
        category: {type: String}, 
        description: { type: String }, 
        discount: { type: String }, 
        image: { type: String },
        size: { type: String },
        quantity: { type: String },
        color: { type: String },
        price: { type: String },
        name: { type: String },
    }], 
    shipping_address: { type: String }, 
    order_number: { type: String },
    total_sum: { type: String },
    status: { type: String },
    store_id: { type: String },
    order_date: { type: String },
    payment_id: { type: String }, 

})



module.exports = mongoose.model("orders", orderScehma);