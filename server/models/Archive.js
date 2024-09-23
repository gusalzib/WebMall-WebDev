var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var archiveSchema = new Schema({
    products: [{
        product_id: {type: String}, 
    }], 
    order_id: { type: String }, 
    payment_id: { type: String }, 
    buyer_id: { type: String },
    order_date: { type: String },

})



module.exports = mongoose.model("archives", archiveSchema);