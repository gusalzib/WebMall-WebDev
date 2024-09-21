/* ===============================PRODUCT ENDPOINT========================================== */
var Product = require("../models/Product.js");


exports.createProduct = async (req, res) => {
    try {
        const newProduct = new Product();
        //creating two variables to read the article info from the body params. 
        const productName = req.body.name;
        const productPrice = req.body.price;
        const productCategory = req.body.category;
        const productDiscount = req.body.discount;
        const productColor = req.body.color;
        const productSize = req.body.size;
        const productDescription = req.body.description;
        const productImage = req.body.image;
        const productQuantity = req.body.quantity;
        

        newProduct.name = productName;
        newProduct.category = productCategory;
        newProduct.price = productPrice
        newProduct.discount = productDiscount
        newProduct.size = productSize
        newProduct.color = productColor
        newProduct.quantity = productQuantity
        newProduct.description = productDescription
        newProduct.image = productImage
        

        // here we are telling it to wait for the data to actually be stored before returning any responses to the user. the Async keyword is needed if we want to use the await.
        await newProduct.save();// This is THE function that stores the variables into the collection on the DB

        // 201 code indictes Create successfully
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ "Message": "Failed to create product please try again or contact support." });
    }
}; 


exports.deleteSpecificProduct = async (req, res) => {
    try {
        const productID = req.params.productID;
        const deletedProduct = await Product.findByIdAndDelete(productID);
        res.status(200).json(deletedProduct);// 202 mean Accepted the request with no problems
    } catch (error) {
        res.status(500).json({ "Message": "Failed to delete product please try again or contact support." });
    }
};


exports.deleteAllProducts = async (req, res) => {
    try {
        const deletedProduct = await Product.deleteMany({});
        res.status(200).json(deletedProduct);// 202 mean Accepted the request with no problems
    } catch (error) {
        console.error("Error deleting all buyers: ", error);  
        res.status(400).json({ "Message": "Failed to delete products please try again or contact support." })
    }
}


exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ "Message": "Products not found!" });

    }
};


exports.getSpecificProduct = async (req, res) => {
    try {
        const productID = req.params.productID;
        //console.log(productID);
        if (!productID) {
            res.status(404).json({ "Message": "product does not exist!" });
        }
        const product = await Product.findById(productID);
        if (!product) {
            res.status(404).json({ "Message": "product does not exist!" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(204).json({ "Message": "Product not found!" });
    }
};



exports.updateSpecificProduct = async (req, res) => {
    try {
        const productId = req.params.productID;
        const updatedProduct = await Product.findByIdAndUpdate(productId,
            {
                name: req.body.name,
                price: req.body.price,
                discount: req.body.discount,
                category: req.body.category,
                color: req.body.color,
                size: req.body.size,
                quantity: req.body.quantity,
                description: req.body.description,
                image: req.body.image,
            },
            { new: true }
        );
        

        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({ "Message": "Product not found!" })
    }
};


exports.patchSpecificProduct = async (req, res) => {
    try {
        const productId = req.params.productID;
        const patchedProduct = await Product.findByIdAndUpdate(productId,
            {   
                name: req.body.name,
                price: req.body.price,
                discount: req.body.discount,
                category: req.body.category,
                color: req.body.color,
                size: req.body.size,
                quantity: req.body.quantity,
                description: req.body.description,
                image: req.body.image,
            }
        );
        

        res.status(200).json(patchedProduct);
    } catch (error) {
        res.status(500).json({"Message": "Product not found!"})
    }
};