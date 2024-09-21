var mongoose = require('mongoose');
var Schema = mongoose.Schema;
// remove store_name from the ER diagram!
var cartSchema = new Schema({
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
    total_sum: { type: Number }, 

})



module.exports = mongoose.model("cart", cartSchema);