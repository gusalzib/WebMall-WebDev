/* ===============================BUYER ENDPOINTS========================================== */
const Buyer = require("../models/Buyer.js");

exports.sample = async (req, res) => {
    
};

var buyer_id = "";
exports.createbuyer = async (req, res) => {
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

        const checkEmail = (buyerEmail) => {
            return buyerEmail.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
        };
        //make sure the fields are not empty or null
        if (!buyerFname || !buyerMinit || !BuyerLname || !BuyerPhoneNumber || !buyerEmail || !buyerStreet || !buyerZipcode || !buyerCity || !buyerPassword) {
            res.send("Missing buyer information!");
        } else if (!checkEmail) {
            res.json({ "Message": "Invalid email." });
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

        res.status(200).json(newBuyer);
        

    } catch (error) {
        res.status(500).send(error);
    }

};


/* The Cart object should created only when a buyer is registered. This is why, we created this method which is called whenever a 
buyer post request is made to create a buyer and at the same time create cart which contains in it the buyer id that it belongs to. */

var Cart = require("../models/Cart.js");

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


exports.deleteSpecificBuyer = async (req, res) => {
    try {
        const buyerId = req.params.buyer_id;
        deleteCartWithBuyer(buyerId);
        const buyer = await Buyer.findByIdAndDelete(buyerId);
        
        res.status(200).json(buyer);
    } catch (error) {
        res.status(500).json({ "Message": "Buyer not found!" })
    } 
};

exports.deleteAllBuyers = async (req, res) => {
    try {
        await Cart.deleteMany({});  
        const result = await Buyer.deleteMany({});
        res.status(200).json(result);
    } catch (error) {
        console.error("Error deleting all buyers: ", error);  
        res.status(500).json({ "Message": "Could not delete buyers!" });
    }
};


exports.getAllBuyers = async (req, res) => {
    try {
        const buyers = await Buyer.find();
        console.log(buyers);// print the objects in the console to debug
        res.status(200).json(buyers);
    } catch (error) {
        res.status(500).json({ "Error message": "Could not fetch buyers", error });
    }
};


exports.getSpecificBuyer = async (req, res) => {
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
};


exports.updateSpecificBuyer = async (req, res) => {
    try {
        const buyerId = req.params.buyer_id;
        if (!buyerId) {
            res.status(404).json({ "Message": "buyer id does not exist!" })
        }
        const buyer = await Buyer.findByIdAndUpdate(buyerId,
            {
                fname: req.body.fname,
                minit: req.body.minit,
                lname: req.body.lname,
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
};

exports.patchSpecificBuyer = async (req, res) => {
    try {
        const buyerId = req.params.buyer_id;
        if (!buyerId) {
            res.status(404).json({ "Message": "buyer id does not exist!" })
        }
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
};

