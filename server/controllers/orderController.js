/* ===============================Orders ENDPOINTS========================================== */

//post/create an order instance in the database
const Order = require("../models/Order.js");
var Buyer = require("../models/Buyer.js");
var Store = require("../models/Store.js");

var storeId = '66eee5a8089c9540b45d570d';

exports.createOrder = async (req, res) => {

    try {
        const newOrder = new Order();

        const orderBuyerID = req.body.buyer_id;
        const purchasedProducts = req.body.products;
        const orderShippingAddress = req.body.shipping_address;
        const orderNumber = req.body.order_number;
        const total_sum = req.body.total_sum;
        const orderStatus = req.body.status;
        const orderStoreId = req.body.store_id;
        const orderDate = req.body.order_date;
        const orderPaymentId = req.body.payment_id;

        //make sure the fields are not empty or null
        if (!orderBuyerID || !orderShippingAddress || !purchasedProducts || !orderNumber || !total_sum || !orderStatus || !orderStoreId || !orderDate || !orderPaymentId) {
            res.send("Missing order information!");
        }

        newOrder.buyer_id = orderBuyerID;
        newOrder.products = purchasedProducts;
        newOrder.shipping_address = orderShippingAddress;
        newOrder.order_number = orderNumber;
        newOrder.total_sum = total_sum;
        newOrder.status = orderStatus;
        newOrder.store_id = orderStoreId;
        newOrder.order_date = orderDate;
        newOrder.payment_id = orderPaymentId;

        await newOrder.save();

        res.status(201).json(newOrder);
    } catch (error) {
        res.status(500).send({ "Error message": "Failed to place an order please try again or contact support." });
    }

};

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find();
        console.log(orders);// print the objects in the console to debug
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ "Error message": "Could not fetch orders", error });
    }
};

exports.getSpecificOrder = async (req, res) => {
    try {
        const orderId = req.params.order_id;
        if (!orderId) {
            res.status(500).json({"Message": "order id does not exist!"})
        }

        const order = await Order.findById(orderId);
        console.log(order);// print the objects in the console to debug
        res.status(200).json(order);

    } catch (error) {
        res.status(500).json({ "Error message": "Could not fetch orders" });
    }
};
 
exports.deleteAllOrders = async (req, res) => { 
    try {
        const order = await Order.deleteMany({});

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ "Message": "Order not found!" })
    }
};


exports.deleteSpecificOrder = async (req, res) => {
    try {
        const orderId = req.params.order_id;
        const order = await Order.findByIdAndDelete(orderId);

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ "Message": "Order not found!" })
    }
};


exports.updateSpecificOrder = async (req, res) => {
    /* The $push operator adds ONE element to the existing array
    The $each operator is used in case the body params contain more than one element that need to be added to the array  */
    try {
        const orderId = req.params.order_id;
        const order = await Order.findByIdAndUpdate(orderId,
            {
                $push: {
                    products: { $each: req.body.products }
                },
                order_date: req.body.order_date,
                buyer_id: req.body.buyer_id,
                payment_id: req.body.payment_id
            },
            { new: true }
        );
        

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ "Message": "Order not found!" })
    }
};


exports.patchSpecificOrder = async (req, res) => {
    try {
        const orderId = req.params.order_id;

        const order = await Order.findByIdAndUpdate(orderId,
            {   
                
                order_date : req.body.order_date,
                buyer_id: req.body.buyer_id,
                payment_id: req.body.payment_id
            }
        );
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({"Message": "Order not found!"})
    }
};