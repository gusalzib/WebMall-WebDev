var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// How to make products and seller of their respective types?? Like products: {type: Product}
var storeSchema = new Schema({
    store_name: {type: String}, 
    location: { type: String }, 
    org_number: { type: String }, 
    description: { type: String },
    banner_img: { type: String },
    logo_img: { type: String },
    products: { type: String }, 
    sellers: {type: String}
})



module.exports = mongoose.model("stores", storeSchema);