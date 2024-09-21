var mongoose = require('mongoose');
var Schema = mongoose.Schema;
// remove store_name from the ER diagram!
// payment_id so that the order can be linked to the payment
var orderScehma = new Schema({
    buyer_id: {type: String}, 
    products: [{
        category: {type: String}, 
        description: { type: String }, 
        discount: { type: Number }, 
        image: { type: String },
        size: { type: String },
        quantity: { type: Number },
        color: { type: String },
        price: { type: Number },
        name: { type: String },
    }], 
    shipping_address: { type: String }, 
    order_number: { type: String },
    total_sum: { type: Number },
    status: { type: String },
    store_id: { type: String },
    order_date: { type: String },
    payment_id: { type: String }, 

})



module.exports = mongoose.model("orders", orderScehma);