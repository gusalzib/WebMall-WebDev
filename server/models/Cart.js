var mongoose = require('mongoose');
var Schema = mongoose.Schema;
// remove store_name from the ER diagram!
var cartSchema = new Schema({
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
    total_sum: { type: String }, 
})



module.exports = mongoose.model("cart", cartSchema);