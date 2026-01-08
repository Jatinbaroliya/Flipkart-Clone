const Order = require("../models/order-model");
const Razorpay = require('razorpay');

const instance = new Razorpay({
  key_id: process.env.RAZOR_PAY_API_KEY,
  key_secret: process.env.RAZOR_PAY_API_SECRET,
});

const createCartOrder = async (req, res) => {
  const { cartItems } = req.body;
  
  // Calculate total amount from cart items
  let totalAmount = 0;
  cartItems.forEach(item => {
    totalAmount += item.price.cost * (item.quantity || 1);
  });

  const options = {
    amount: Number(totalAmount) * 100, // Convert to paise
    currency: "INR"
  }

  try {
    const order = await instance.orders.create(options);
    res.status(200).json({ order: order, key: process.env.RAZOR_PAY_API_KEY });
  } catch (error) {
    console.log("Error creating Razorpay order:", error);
    res.status(500).json({ msg: "Error creating payment order" });
  }
}

module.exports = createCartOrder;
