var mongoose = require('mongoose');
var Schema = mongoose.Schema;
// remove store_name from the ER diagram!
var cartSchema = new Schema({
    buyer_id: {type: String}, 
    products: { type: String }, 
    total_sum: { type: String }, 
})



module.exports = mongoose.model("cart", cartSchema);