const Buyer = require("../models/Buyer.js");
const emailValidator = require('validator');
const session = require('express-session');
const cookie = require('express-cookie');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const confetti = require('canvas-confetti');


exports.validateUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const buyer = await Buyer.findOne({ email });
        if (!buyer) {
            return res.send("User not found!");
        }   
        
        // const checkPassword = await bcrypt.compare(password, buyer.password);

        // if (!checkPassword) {
        //     return res.send("Incorrect password!");
        // }
        res.cookie('buyer_id', buyer._id, {
            httpOnly: true,
            secure: false,
            maxAge: 24 * 60 * 60 * 1000,
            sameSite: 'lax'
        });

        req.session.isAuthenticated = true;
        req.session.buyer_id = buyer._id;
        req.session.email = email;

    } catch (error) {
        res.status(400).json({ "Message": "Could not find an accoutn associated with this user." });
        return;
    }

}