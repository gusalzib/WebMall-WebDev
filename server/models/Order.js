var mongoose = require('mongoose');
var Schema = mongoose.Schema;
// remove store_name from the ER diagram!
// payment_id so that the order can be linked to the payment
var orderScehma = new Schema({
    buyer_id: {type: String}, 
    products: [{
        product_id: { bsonType: "objectId"},
        product_quantity: { type: Number},
        product_price: {type: Number}
    }], 
    shipping_address: { type: String, required: true }, 
    order_number: { type: String, required: true },
    total_sum: { type: Number, required: true, min: [0, 'cannot be ngative value'] },
    status: { type: String, required: true },
    store_id: { type: String, required: true },
    order_date: { type: String, required: true },
    payment_id: { type: String, required: true }, 

})
    // the old schema


    /*
        $jsonSchema: {
        bsonType: ObjectId,
        required: ["buyer_id", "products", "shipping_address", "order_number", "total_sum",
                    "status", "store_id", "order_date", "payment_id"],
        properties: {
            buyer_id: {
                bsonType: ObjectId, 
            },
            products: {
                bsonType: "array",
                items: {
                    bsonType: "object",
                    required: [
                        "product_id",
                        "product_quantity",
                        "product_price"
                    ],
                    properties: {
                        product_id: {
                            bsonType: ObjectId, 
                        }, 
                        product_quantity: {
                            bsonType: Number, 
                            minimum: 1
                        },
                        product_price: {
                            bsonType: Number, 
                            minimum: 1
                        }                        
                    }

                }
            },
            shipping_address: {
                bsonType: String,
            },
            order_number: {
                bsonType: String, 
            },
            total_sum: {
                bsonType: Number, 
            },
            status: {
                enum: ["complete", "pending", "cancelled", "delivered"]
            },
            store_id: {
                bsonType: ObjectId, 
            },
            order_date: {
                bsonType: Date,
                default: Date.now
            },
            payment_id: {
                bsonType: String, 
            }

        }

    }

 */
module.exports = mongoose.model("orders", orderScehma);