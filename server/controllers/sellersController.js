/* ===============================SELLERS ENDPOINT========================================== */

const Seller = require("../models/Seller.js");

const getSellers = async (req, res) => {
    try {
        const sellers = await Seller.find({});
        res.status(200).json(sellers);
    } catch (error) {
        res.status(500).json({message: "An error occurred"});
    }
}

const getOneSeller = async (req, res) => {
    try {
        const seller_Id = req.params; //getting id from url
        const seller = await Seller.findById(seller_Id);
        res.status(200).json(seller);
    } catch (error) {
        res.status(500).json({message: "An error occurred"});
    }
}

const createSeller = async (req, res) => {
    try {
        const seller = await Seller.create(req.body); //whenever we use this "await" we use add "async" in the method param
        res.status(200).json(seller);
    } catch (error) {
        res.status(500).json({message: "An error occurred"});
    }
}

const updateSeller = async (req, res) => {
    try {
        const seller_Id = req.params;
        const seller = await Seller.findByIdAndUpdate(seller_Id, req.body) //this is a specific method for finding
        // by ID and updating
        //req.body is for updating the body
        if(!seller){
            return res.status(404).json({message: "Seller not found"}) // this is in case the seller does not exist
        } else {
            const modifiedSeller = await Seller.findById(seller_Id);
            res.status(200).json(modifiedSeller); // this here returns the updated seller in full
        }
    } catch (error) {
        res.status(500).json({message: "An error occurred"});
    }
}

const deleteSeller = async (req, res) => {
    try {
        const seller_Id = req.params;
        const seller = await Seller.findByIdAndDelete(seller_Id);

        if (!seller) {
            return res.status(404).json({message: "Seller not found"});
        }
        res.status(200).json({message: "Seller successfully deleted!"})
    } catch (error) {
        res.status(500).json({message: "An error occurred"});
    }
}

module.exports = {
    getSellers,
    getOneSeller,
    createSeller,
    updateSeller,
    deleteSeller
};