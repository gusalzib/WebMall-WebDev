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
    const cart = await Cart.findById( cartId);
    const productId = req.body.productID;

    const product = await cart.products.find(products => products.product_id === productId);
    const productPrice = await Product.findById(productId).then(product => product.price);
    const cartTotalsum = cart.total_sum;
    const new_sum = cartTotalsum + productPrice;

    if(product) {

        //const productToUpdate = cart.find(products => products.products_id === productID);
        const newQuantity =  product.product_quantity +1 ;   
        console.log("this is the quantity" + newQuantity);  
        const updatedQuantity = await Cart.findOneAndUpdate(
            {_id: cartId, "products.product_id" : productId},
            {$set:{"products.$.product_quantity": newQuantity}},
            {new:true}
            )    
        updatedCart = await Cart.findById(cartId);
        updatedCart.total_sum = new_sum;
        console.log ("if number > 0 works ");
        await updatedCart.save();
    
    } else {
        console.log(" THERE IS NO PRODUCT ");
        const myProduct = {
            product_id : productId,
            product_quantity : 1,
            product_price : productPrice
            } 
        updatedCart = await Cart.findByIdAndUpdate(cartId,
            {
                $push: { products: myProduct,
            },
                total_sum : new_sum,
            },
            {new: true}   
        );
        await updatedCart.save();
    }
    res.status(200).json(updatedCart);
}