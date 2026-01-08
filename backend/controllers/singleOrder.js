const Razorpay = require('razorpay');

// Check if Razorpay credentials are configured
if (!process.env.RAZOR_PAY_API_KEY || !process.env.RAZOR_PAY_API_SECRET || 
    process.env.RAZOR_PAY_API_KEY.includes('your_') || process.env.RAZOR_PAY_API_SECRET.includes('your_')) {
  console.warn('Warning: Razorpay API keys are not configured properly in .env file');
}

const instance = new Razorpay({
  key_id: process.env.RAZOR_PAY_API_KEY,
  key_secret: process.env.RAZOR_PAY_API_SECRET,
});

const buyProduct = async (req, res) => {
  const { product } = req.body;
  
  // Validate Razorpay credentials
  if (!process.env.RAZOR_PAY_API_KEY || !process.env.RAZOR_PAY_API_SECRET || 
      process.env.RAZOR_PAY_API_KEY.includes('your_') || process.env.RAZOR_PAY_API_SECRET.includes('your_')) {
    return res.status(500).json({ 
      msg: "Payment gateway not configured. Please configure Razorpay API keys in .env file" 
    });
  }

  const options = {
    amount: Number(product.price.cost) * 100,
    currency: "INR"
  }

  try {
    const order = await instance.orders.create(options);
    res.status(200).json({ order: order, key: process.env.RAZOR_PAY_API_KEY });
  } catch (error) {
    console.log("Error creating Razorpay order:", error);
    const errorMsg = error.error?.description || error.message || "Error creating payment order";
    res.status(500).json({ 
      msg: `Payment error: ${errorMsg}. Please check your Razorpay API credentials.` 
    });
  }
}

module.exports = buyProduct;