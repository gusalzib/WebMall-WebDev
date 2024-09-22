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
        
        validateProduct(productName, productPrice, productDiscount, productCategory, productColor, productSize, productQuantity,
            productDescription, productImage);

        newProduct.name = productName;
        newProduct.category = productCategory;
        newProduct.price = productPrice;
        newProduct.discount = productDiscount;
        newProduct.size = productSize;
        newProduct.color = productColor;
        newProduct.quantity = productQuantity;
        newProduct.description = productDescription;
        newProduct.image = productImage;
        
        // here we are telling it to wait for the data to actually be stored before returning any responses to the user. the Async keyword is needed if we want to use the await.
        await newProduct.save();// This is THE function that stores the variables into the collection on the DB

        res.status(200).json(newProduct);
    } catch (error) {
        res.status(500).json({ "Message": "Failed to create product please try again or contact support." });
        return;

    }
}; 


exports.deleteSpecificProduct = async (req, res) => {
    try {
        const productID = req.params.productID;
        
        if (!productID) {
            res.status(400).send("Product does not exist.");
            return;
        }

        const deletedProduct = await Product.findByIdAndDelete(productID);

        if (!deletedProduct) {
            res.status(400).send("Product is not deleted. Please try again.");
            return;
        }
        res.status(200).json(deletedProduct);
    } catch (error) {
        res.status(500).json({ "Message": "Failed to delete product please try again or contact support." });
        return;
    }
};


exports.deleteAllProducts = async (req, res) => {
    try {
        const deletedProduct = await Product.deleteMany({});

        if (!deletedProduct) {
            res.status(400).send("Products could not be deleted. Please try again.");
            return;
        }
        res.status(200).json(deletedProduct);// 202 mean Accepted the request with no problems
    } catch (error) {
        console.error("Error deleting all buyers: ", error);  
        res.status(400).json({ "Message": "Failed to delete products please try again or contact support." });
        return;
    }
}


exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();

        if (!products) {
            res.status(404).send("Product was not found");
            return;
        }
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ "Message": "Products not found!" });
        return;
    }
};


exports.getSpecificProduct = async (req, res) => {
    try {
        const productID = req.params.productID;
        //console.log(productID);
        if (!productID) {
            res.status(404).json({ "Message": "product does not exist!" });
            return;
        }
        const product = await Product.findById(productID);
        if (!product) {
            res.status(404).json({ "Message": "product does not exist!" });
            return;
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ "Message": "Product not found!" });
        return;
    }
};

function validateProduct(name, price, discount, category, color, size, quantity, description, image) {
        if (!name || !price || !discount || !category || !color || !size || !quantity || !description || !image) {
            res.status(400).send("Missing product information.");
            return;
        } else if (typeof discount != "number" ||typeof price != "number"||typeof quantity!= "number") {
            res.status(400).send("Quantity, price and discount must be a number value.")
            return;
        }else if (productPrice < 0 || productDiscount < 0 || productQuantity < 0) {
            res.status(400).send("Cannot enter a negative value");
            return;
        } 
        else if ((name.length > 100)) {
            res.status(400).send("Product name is too long.");
            return;
        } else if ((description.length > 700)) {
            res.status(400).send("Product description is too long.");
            return;
        }else if (discount > 100) {
            res.status(400).send("Max discount is 100%");
            return;
        }
}


exports.updateSpecificProduct = async (req, res) => {
    try {
        const productId = req.params.productID;
        if (!productId) {
            res.status(404).json({ "Message": "product does not exist!" });
            return;
        }

        var name = req.body.name;
        var price = req.body.price;
        var discount = req.body.discount;
        var category = req.body.category;
        var color = req.body.color;
        var size = req.body.size;
        var quantity = req.body.quantity;
        var description = req.body.description;
        var image = req.body.image;
        
        validateProduct(name, price, discount, category, color, size, quantity, description, image);

        const updatedProduct = await Product.findByIdAndUpdate(productId,
            {
                name: name,
                price: price,
                discount: discount,
                category: category,
                color: color,
                size: size,
                quantity: quantity,
                description: description,
                image: image,
            },
            { new: true }
        );
        

        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({ "Message": "Product not found!" });
        return;
    }
};


exports.patchSpecificProduct = async (req, res) => {
    try {
        const productId = req.params.productID;
        if (!productId) {
            res.status(400).send("Product was not found.");
            return;
        }


        var name = req.body.name;
        var price = req.body.price;
        var discount = req.body.discount;
        var category = req.body.category;
        var color = req.body.color;
        var size = req.body.size;
        var quantity = req.body.quantity;
        var description = req.body.description;
        var image = req.body.image;
        
        validateProduct(name, price, discount, category, color, size, quantity, description, image);

        const patchedProduct = await Product.findByIdAndUpdate(productId,
            {   
                name: name,
                price: price,
                discount: discount,
                category: category,
                color: color,
                size: size,
                quantity: quantity,
                description: description,
                image: image,
            }
        );
        

        res.status(200).json(patchedProduct);
    } catch (error) {
        res.status(500).json({"Message": "Product not found!"})
    }
};