var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var archiveSchema = new Schema({
    products: {type: String}, 
    order_id: { type: String }, 
    payment_id: { type: String }, 
    buyer_name: { type: String },
    payment_date: { type: String },

})



module.exports = mongoose.model("archives", archiveSchema);