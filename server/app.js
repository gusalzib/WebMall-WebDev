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

app.post("/products", async(request, response) => {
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

    //we can use this send statment to send some sort of confirmation to the user, but this is not the best or most professional way to do it. 
    //response.send("The article has been stored");
    
    response.json(newProduct);
})

app.delete("/products/:productID", async(request, response ) => {
const productID = request.params.productID;
const deletedProduct = await Product.findByIdAndDelete(productID); 
response.json(deletedProduct);
});


app.listen(port, function(err) {
    if (err) throw err;
    console.log(`Express server listening on port ${port}, in ${env} mode`);
    console.log(`Backend: http://localhost:${port}/api/`);
    console.log(`Frontend (production): http://localhost:${port}/`);
});

module.exports = app;
