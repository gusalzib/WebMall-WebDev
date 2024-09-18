var express = require('express');
var mongoose = require('mongoose');
var morgan = require('morgan');
var path = require('path');
var cors = require('cors');
var history = require('connect-history-api-fallback');

// Variables
var mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/webmall';
var port = process.env.PORT || 3000;

// Connect to MongoDB
mongoose.connect(mongoURI).catch(function(err) {
    console.error(`Failed to connect to MongoDB with URI: ${mongoURI}`);
    console.error(err.stack);
    process.exit(1);
}).then(function() {
    console.log(`Connected to MongoDB with URI: ${mongoURI}`); // mistake when forward porting
});

// Create Express app
var app = express();
// Parse requests of content-type 'application/json'
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// HTTP request logger
app.use(morgan('dev'));
// Enable cross-origin resource sharing for frontend must be registered before api
app.options('*', cors());
app.use(cors());

// Import routes
app.get('/api', function(req, res) {
    res.json({'message': 'Welcome to your DIT342 backend ExpressJS project!'});
});

// Catch all non-error handler for api (i.e., 404 Not Found)
app.use('/api/*', function (req, res) {
    res.status(404).json({ 'message': 'Not Found' });
});

// Configuration for serving frontend in production mode
// Support Vuejs HTML 5 history mode
app.use(history());
// Serve static assets
var root = path.normalize(__dirname + '/..');
var client = path.join(root, 'client', 'dist');
app.use(express.static(client));

// Error handler (i.e., when exception is thrown) must be registered last
var env = app.get('env');
// eslint-disable-next-line no-unused-vars
app.use(function(err, req, res, next) {
    console.error(err.stack);
    var err_res = {
        'message': err.message,
        'error': {}
    };
    if (env === 'development') {
        // Return sensitive stack trace only in dev mode
        err_res['error'] = err.stack;
    }
    res.status(err.status || 500);
    res.json(err_res);
});


/* ===============================PRODUCT ENDPOINT========================================== */
var Product = require("./models/Product.js");

app.post("/products", async (request, response) => {
    try {
    const newProduct = new Product();
    //creating two variables to read the article info from the body params. 
    const productName = request.body.name;
    const productPrice = request.body.price;
    const productCategory = request.body.category;
    const productDiscount = request.body.discount;
    const productColor = request.body.color;
    const productSize = request.body.size;
    const productDescription = request.body.description;
    const productImage = request.body.image;
    const productQuantity = request.body.quantity;
    const productWeight = request.body.weight;

    newProduct.name = productName;
    newProduct.category = productCategory;
    newProduct.price = productPrice
    newProduct.discount = productDiscount
    newProduct.size = productSize
    newProduct.color = productColor
    newProduct.quantity = productQuantity
    newProduct.description = productDescription
    newProduct.image = productImage
    newProduct.weight = productWeight;

    // here we are telling it to wait for the data to actually be stored before returning any responses to the user. the Async keyword is needed if we want to use the await.
    await newProduct.save();// This is THE function that stores the variables into the collection on the DB

    // 201 code indictes Create successfully
    response.status(201).json(newProduct);
    } catch (error) {
        response.status(500).json({ "Message": "Failed to create product please try again or contact support." });
    }

})

app.delete("/products/:productID", async (req, res) => {
    try {
        const productID = req.params.productID;
        const deletedProduct = await Product.findByIdAndDelete(productID); 
        res.status(202).json(deletedProduct);// 202 mean Accepted the request with no problems
    } catch(error) {
        res.status(500).json({ "Message": "Failed to delete product please try again or contact support." });
    }

});

app.delete("/products", async (req, res) => {
    try {
        const deletedProduct = await Product.deleteMany({});
        res.status(202).json(deletedProduct);// 202 mean Accepted the request with no problems
    } catch (error) {
        res.status(500).json({ "Message": "Failed to delete products please try again or contact support." })
    }
});

app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();

        res.json(products);        
    } catch (error) {
        res.status(200).json({ "Message": "Products not found!" });

    }

});

app.get("/products/:product_id", async (req, res) => {
    try {
        const productID = req.params.product_id;
        const product = await Product.findById(productID);

        res.status(200).json(product);        
    } catch (error) {
        res.status(204).json({ "Message": "Product not found!" });        
    }

}); 




/* ===============================Orders ENDPOINTS========================================== */
//post/create an order instance in the database
const Order = require("./models/Order.js");
app.post("/orders", async (req, res) => {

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

        res.json(newOrder);
    } catch (error) {
        res.send(error);
    }

});
//get all orders from database
//this endpoint was not working. I disabled the Accept header and now it works. 
app.get("/orders", async (req, res) => {
    try {
        const orders = await Order.find();
        console.log(orders);// print the objects in the console to debug
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ "Error message": "Could not fetch orders", error });
    }
})
//get a specific order
app.get("/orders/:order_id", async (req, res) => {
    try {
        const orderId = req.params.order_id;
        if (!orderId) {
            res.status(404).json({"Message": "order id does not exist!"})
        }

        const order = await Order.findById(orderId);
        console.log(order);// print the objects in the console to debug
        res.status(200).json(order);

    } catch (error) {
        res.status(500).json({ "Error message": "Could not fetch orders" });
    }
})
//delete an order
app.delete("/orders/:order_id", async (req, res) => {
    try {
        const orderId = req.params.order_id;
        const order = await Order.findByIdAndDelete(orderId);

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ "Message": "Order not found!" })
    }

});
//delete all orders
app.delete("/orders", async (req, res) => {
    try {
        const order = await Order.deleteMany({});

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ "Message": "Order not found!" })
    }

});

app.delete("/deleteFirstOrder", async (req, res) => {
    try {
        const order = await Order.deleteOne({});

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ "Message": "Order not found!" })
    }

});

//put/update an order
app.put("/orders/:order_id", async (req, res) => {
    /* The $push operator adds ONE element to the existing array
    The $each operator is used in case the body params contain more than one element that need to be added to the array  */
    try {
        const orderId = req.params.order_id;
        const order = await Order.findByIdAndUpdate(orderId,
            {
                $push: {
                    products:{$each : req.body.products }
                },
                order_date : req.body.order_date,
                buyer_id: req.body.buyer_id,
                payment_id: req.body.payment_id
            },
            {new: true}
        );
        

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({"Message": "Order not found!"})
    }

})
//patch an order
app.patch("/orders/:order_id", async (req, res) => {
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

})
/* ===============================BUYER ENDPOINTS========================================== */
//post/create a Buyer instance in the database
const Buyer = require("./models/Buyer.js");
var buyer_id = "";
app.post("/buyer", async (req, res) => {
    try {
        const newBuyer = new Buyer();

        const buyerFname = req.body.fname;
        const buyerMinit = req.body.minit;
        const BuyerLname = req.body.lname;
        const BuyerPhoneNumber = req.body.phone_number;
        const buyerEmail = req.body.email;
        const buyerStreet = req.body.street;
        const buyerZipcode = req.body.zipcode;
        const buyerCity = req.body.city;
        const buyerPassword = req.body.password;

        //make sure the fields are not empty or null
        if (!buyerFname || !buyerMinit || !BuyerLname || !BuyerPhoneNumber || !buyerEmail || !buyerStreet || !buyerZipcode || !buyerCity || !buyerPassword) {
            res.send("Missing buyer information!");
        }

        newBuyer.fname = buyerFname;
        newBuyer.minit = buyerMinit;
        newBuyer.lname = BuyerLname;
        newBuyer.phone_number = BuyerPhoneNumber;
        newBuyer.email = buyerEmail;
        newBuyer.street = buyerStreet;
        newBuyer.zipcode = buyerZipcode;
        newBuyer.city = buyerCity;
        newBuyer.password = buyerPassword;

        await newBuyer.save();

        buyer_id = newBuyer._id;
        createBuyerCart(buyer_id);

        res.json(newBuyer);
        

    } catch (error) {
        res.send(error);
    }

});

/* The Cart object should created only when a buyer is registered. This is why, we created this method which is called whenever a 
buyer post request is made to create a buyer and at the same time create cart which contains in it the buyer id that it belongs to. */
var Cart = require("./models/Cart.js");

async function createBuyerCart(buyerId) {
    const newCart = new Cart();

    const buyer_id = buyerId;
    const products = [];
    const total_sum = 0;

    newCart.buyer_id = buyer_id;
    newCart.products = products;
    newCart.total_sum = total_sum;

    await newCart.save();
}

//find the cart by buyer id. fetch the cart id and then delete the cart by its id. 
async function deleteCartWithBuyer(buyerId) {
    const cart = await Cart.findOne({ "buyer_id": buyerId });
    const cart_id = cart._id;
    await Cart.findByIdAndDelete(cart_id);
}
//delete a buyer and the associated cart
app.delete("/buyer/:buyer_id", async (req, res) => {
    try {
        const buyerId = req.params.buyer_id;
        deleteCartWithBuyer(buyerId);
        const buyer = await Buyer.findByIdAndDelete(buyerId);
        
        res.status(200).json(buyer);
    } catch (error) {
        res.status(500).json({ "Message": "Buyer not found!" })
    }

});

//delete all buyers
app.delete("/buyer", async (req, res) => {
    try {
        const buyer = await Buyer.deleteMany({});

        res.status(200).json(buyer);
    } catch (error) {
        res.status(500).json({ "Message": "Buyer not found!" })
    }

});

//delete the first buyer in the buyers collection (not the latest but the first one, like popping an element of a stack)
app.delete("/deleteABuyer", async (req, res) => {
    try {
        const buyer = await Buyer.deleteOne({});

        res.status(200).json(buyer);
    } catch (error) {
        res.status(500).json({ "Message": "Buyer not found!" })
    }

});

//get all buyers from database
app.get("/buyers", async (req, res) => {
    try {
        const buyers = await Buyer.find();
        console.log(buyers);// print the objects in the console to debug
        res.status(200).json(buyers);
    } catch (error) {
        res.status(500).json({ "Error message": "Could not fetch orders", error });
    }
});
//get a specific buyer
app.get("/buyer/:buyer_id", async (req, res) => {
    try {
        const buyerId = req.params.buyer_id;
        if (!buyerId) {
            res.status(404).json({ "Message": "buyer id does not exist!" })
        }

        const buyer = await Buyer.findById(buyerId);
        console.log(buyer);// print the objects in the console to debug
        res.status(200).json(buyer);

    } catch (error) {
        res.status(500).json({ "Error message": "Could not fetch buyers" });
    }
});
//put/update a buyer
app.put("/buyer/:buyer_id", async (req, res) => {

    try {
        const buyerId = req.params.buyer_id;
        const buyer = await Buyer.findByIdAndUpdate(buyerId,
            {
                fname: req.body.order_date,
                minit: req.body.buyer_id,
                lname: req.body.payment_id,
                phone_number: req.body.phone_number,
                email: req.body.email,
                street: req.body.street,
                zipcode: req.body.zipcode,
                city: req.body.city,
                password: req.body.password
            }
        );
        res.status(200).json(buyer);
    } catch (error) {
        res.status(500).json({ "Message": "Buyer not found!" })
    }
});
//patch a buyer
app.patch("/buyer/:buyer_id", async (req, res) => {
    try {
        const buyerId = req.params.buyer_id;
        const buyer = await Buyer.findByIdAndUpdate(buyerId,
            {
                email: req.body.email,
                street: req.body.street,
                zipcode: req.body.zipcode,
                city: req.body.city,
                password: req.body.password
            }
        );
        res.status(200).json(buyer);
    } catch (error) {
        res.status(500).json({ "Message": "Buyer not found!" })
    }

});
app.listen(port, function(err) {
    if (err) throw err;
    console.log(`Express server listening on port ${port}, in ${env} mode`);
    console.log(`Backend: http://localhost:${port}/api/`);
    console.log(`Frontend (production): http://localhost:${port}/`);
});

module.exports = app;
