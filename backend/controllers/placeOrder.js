const { getPool } = require("../Database/Connection");

const placeOrder = async (req, res) => {
    console.log("-------------------------------");

    try {
        const { cartItems, username } = req.body;
        const pool = getPool();

        // Add purchasedDate to each item
        cartItems.forEach(item => {
            item.purchasedDate = new Date();
        });

        // Check if order exists for this username
        const [existingOrders] = await pool.execute(
            'SELECT * FROM orders WHERE username = ?',
            [username]
        );

        if (existingOrders.length === 0) {
            // Create new order
            await pool.execute(
                'INSERT INTO orders (username, orders) VALUES (?, ?)',
                [username, JSON.stringify(cartItems)]
            );
            console.log("Order Saved");
        } else {
            // Update existing order - merge with existing orders
            const existingOrder = existingOrders[0];
            // Handle both cases: JSON column returns object, but sometimes it might be a string
            const existingItems = typeof existingOrder.orders === 'string' 
                ? JSON.parse(existingOrder.orders || '[]')
                : (existingOrder.orders || []);
            const updatedItems = [...existingItems, ...cartItems];
            
            await pool.execute(
                'UPDATE orders SET orders = ? WHERE username = ?',
                [JSON.stringify(updatedItems), username]
            );
            console.log("products added");
        }

        res.status(200).json({ msg: "success" });
    } catch (e) {
        console.log(e);
        res.status(500).json({ msg: "Error placing order" });
    }
}

module.exports = placeOrder;