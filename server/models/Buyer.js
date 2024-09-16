var mongoose = require('mongoose');
var Schema = mongoose.Schema;
// remove store_name from the ER diagram!
var buyerSchema = new Schema({
    fname: {type: String}, 
    minit: { type: String }, 
    lname: { type: String }, 
    phone_number: { type: String },
    email: { type: String },
    street: { type: String },
    zipcode: { type: String },
    city: { type: String },
    password: { type: String }, 
    
})



module.exports = mongoose.model("buyers", buyerSchema);