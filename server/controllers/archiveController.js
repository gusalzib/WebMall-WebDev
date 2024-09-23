/* ===============================ARCHIVE ENDPOINT========================================== */
var Archive = require("../models/Archive.js")
var Order = require("../models/Order.js");


exports.createArchive = async (req, res) => {
    try {
        const orderId = req.body.order_id;
        const order = await Order.findById(orderId);
        try{
            const newArchive = new Archive();
            newArchive.products = { $push: 
                { products:{$each : order.products }
                },}, {new: true};
            newArchive.order_id = order._id;
            newArchive.payment_id = order.payment_id;
            newArchive.buyer_id = order.buyer_id;
            newArchive.order_date = order.order_date;
            await newArchive.save();
            res.status(202).json(newArchive);
        } catch (error){
            res.status(404).json({"Message": "Archive not found"});
        }
    } catch (error){
        res.status(404).json({"Message": "Order not found"});
    }
}

exports.getAllArchives = async (req, res) => {
    try {   
        const archives = await Archive.find();
        if(!archives.length == 0){
            res.status(202).json(archives);
        }else{
            res.status(202).json({"Message" : "There is no archive "});
        }
    }catch (error){
        res.status(404).json({"Message" : "No archives found."})
    }
}