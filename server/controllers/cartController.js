/* ===============================CART ENDPOINT========================================== */
var Cart = require("../models/Cart.js");
var Product = require("../models/Product.js");


exports.createCart = async (req, res) => {
    //Create a cart (only used for postman)
    
    const newCart = new Cart();

    const buyer_id = req.body.buyer_id;
    const products = req.body.products;
    const total_sum = req.body.total_sum;

    newCart.buyer_id = buyer_id;
    newCart.products = [];
    newCart.total_sum = total_sum;

    await newCart.save();

    res.json(newCart);

}

exports.deleteCartById = async (req, res) => {  //delete a cart (only used for postman)
    const cart = req.params.cart;
    const deletedCart = await Cart.findByIdAndDelete(cart); 
    res.json(deletedCart);
}

exports.deleteAllCarts = async (req, res) => {
const deletedCarts =await Cart.deleteMany({});
res.status(200).json({deletedCarts});

}

exports.getAllCarts = async (req, res) => {
    const carts = await Cart.find();
    res.status(200).json({carts});
}
exports.getCartById = async (req, res) => {
    const cartId = req.params.cart_id;
    const carts = await Cart.find({_id : cartId});
    res.status(200).json({carts});
}


exports.putProductInCart = async (req, res) => {  
    const cartId = req.params.cart_id;
    const productID = req.body.productID;
    const productPrice = await Product.findOne({_id :productID }).then(product => product.price);
    const totalSumBeforeUpdate = await Cart.findOne({_id :cartId }).then(cart => cart.total_sum);
    const new_sum = totalSumBeforeUpdate + productPrice;
    
    const updatedCart = await Cart.findByIdAndUpdate(cartId,
        {
            $push: {
                products:{$each : req.body.products }
            },
            total_sum : new_sum,
        },
        {new: true}
    );
    res.status(200).json(updatedCart);
}