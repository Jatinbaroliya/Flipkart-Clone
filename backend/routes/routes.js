const express = require("express");
const router = express.Router();
const dotenv = require('dotenv');
dotenv.config();
const apiKey = process.env.RAZOR_PAY_API_KEY;
const apiSecret = process.env.RAZOR_PAY_API_SECRET
const crypto = require('crypto')


// controllers-------------------
const fetchProducts = require("../controllers/fetchProducts");
const signUp = require("../controllers/signUp");
const logIn = require("../controllers/logInUser");
const fetchProductDetails = require("../controllers/fetchProductDetails");
const buyProduct = require("../controllers/singleOrder");
const placeOrder = require("../controllers/placeOrder");
const orders = require("../controllers/orders");
const createCartOrder = require("../controllers/cartOrder");
const Order = require("../models/order-model");
// -----------------------------

router.get("/fetchProducts", fetchProducts)
router.post("/signup", signUp)
router.post("/login", logIn)
router.post("/productDetails", fetchProductDetails)
router.post("/buyProduct", buyProduct)
router.post("/placeOrder", placeOrder)
router.post("/createCartOrder", createCartOrder)
router.post("/orderHistory", orders)

router.post("/paymentVerification", async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, product, cartItems, userName } = req.body;
    

    const sha = crypto.createHmac("sha256", apiSecret)
    sha.update(`${razorpay_order_id}|${razorpay_payment_id}`)
    const digest = sha.digest("hex");

    if (digest == razorpay_signature) {
        const date = new Date();
        const data = await Order.findOne({ username:userName });
      
        if (cartItems && cartItems.length > 0) {
            // Handle cart items
            cartItems.forEach(item => {
                item.purchasedDate = date;
            });

            if (!data) {
                const newOrder = new Order({ username: userName, orders: cartItems })
                await newOrder.save();
                res.status(200).json({ msg: "order completed successfully! last stage" })
            } else {
                cartItems.forEach(item => data.orders.push(item));
                await data.save();
                console.log("products added");
                res.status(200).json({ msg: "order completed successfully! last stage" })
            }
        } else if (product) {
            // Handle single product
            product.purchasedDate = date;
            
            if (!data) {
                const newOrder = new Order({ username: userName, orders: [product] })
                await newOrder.save();
                res.status(200).json({ msg: "order completed successfully! last stage" })
            } else {
                data.orders.push(product)
                await data.save();
                console.log("product added");
                res.status(200).json({ msg: "order completed successfully! last stage" })
            }
        } else {
            res.status(400).json({ msg: "No items to process" })
        }
    } else {
        res.status(501).json({ msg: "Transaction is not legit" })
    }



})


router.get("/getKey", (req, res) => {
    res.status(200).json({ key: apiKey })
})


module.exports = router