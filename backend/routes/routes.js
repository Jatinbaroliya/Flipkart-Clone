const express = require("express");
const router = express.Router();
const dotenv = require('dotenv');
dotenv.config();
const apiKey = process.env.RAZOR_PAY_API_KEY;
const apiSecret = process.env.RAZOR_PAY_API_SECRET;
const crypto = require('crypto');
const { getPool } = require("../Database/Connection");

// controllers-------------------
const fetchProducts = require("../controllers/fetchProducts");
const signUp = require("../controllers/signUp");
const logIn = require("../controllers/logInUser");
const fetchProductDetails = require("../controllers/fetchProductDetails");
const buyProduct = require("../controllers/singleOrder");
const placeOrder = require("../controllers/placeOrder");
const orders = require("../controllers/orders");
const createCartOrder = require("../controllers/cartOrder");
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
    

    const sha = crypto.createHmac("sha256", apiSecret);
    sha.update(`${razorpay_order_id}|${razorpay_payment_id}`);
    const digest = sha.digest("hex");

    if (digest == razorpay_signature) {
        const date = new Date();
        const pool = getPool();
        
        try {
            const [existingOrders] = await pool.execute(
                'SELECT * FROM orders WHERE username = ?',
                [userName]
            );
      
            if (cartItems && cartItems.length > 0) {
                // Handle cart items
                cartItems.forEach(item => {
                    item.purchasedDate = date;
                });

                if (existingOrders.length === 0) {
                    await pool.execute(
                        'INSERT INTO orders (username, orders) VALUES (?, ?)',
                        [userName, JSON.stringify(cartItems)]
                    );
                    res.status(200).json({ msg: "order completed successfully! last stage" });
                } else {
                    const existingOrder = existingOrders[0];
                    // Handle both cases: JSON column returns object, but sometimes it might be a string
                    const existingItems = typeof existingOrder.orders === 'string' 
                        ? JSON.parse(existingOrder.orders || '[]')
                        : (existingOrder.orders || []);
                    const updatedItems = [...existingItems, ...cartItems];
                    
                    await pool.execute(
                        'UPDATE orders SET orders = ? WHERE username = ?',
                        [JSON.stringify(updatedItems), userName]
                    );
                    console.log("products added");
                    res.status(200).json({ msg: "order completed successfully! last stage" });
                }
            } else if (product) {
                // Handle single product
                product.purchasedDate = date;
                
                if (existingOrders.length === 0) {
                    await pool.execute(
                        'INSERT INTO orders (username, orders) VALUES (?, ?)',
                        [userName, JSON.stringify([product])]
                    );
                    res.status(200).json({ msg: "order completed successfully! last stage" });
                } else {
                    const existingOrder = existingOrders[0];
                    // Handle both cases: JSON column returns object, but sometimes it might be a string
                    const existingItems = typeof existingOrder.orders === 'string' 
                        ? JSON.parse(existingOrder.orders || '[]')
                        : (existingOrder.orders || []);
                    existingItems.push(product);
                    
                    await pool.execute(
                        'UPDATE orders SET orders = ? WHERE username = ?',
                        [JSON.stringify(existingItems), userName]
                    );
                    console.log("product added");
                    res.status(200).json({ msg: "order completed successfully! last stage" });
                }
            } else {
                res.status(400).json({ msg: "No items to process" });
            }
        } catch (e) {
            console.log(e);
            res.status(500).json({ msg: "Error processing order" });
        }
    } else {
        res.status(501).json({ msg: "Transaction is not legit" });
    }
})


router.get("/getKey", (req, res) => {
    res.status(200).json({ key: apiKey })
})


module.exports = router