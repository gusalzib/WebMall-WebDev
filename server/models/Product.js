var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var productSchema = new Schema({
    category: {type: String}, 
    description: { type: String }, 
    discount: { type: String }, 
    image: { type: String },
    size: { type: String },
    quantity: { type: Number },
    color: { type: String },
    price: { type: Number },
    name: { type: String },
})



module.exports = mongoose.model("products", productSchema);