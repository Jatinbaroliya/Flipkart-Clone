const { getPool } = require("../Database/Connection");

const orders = async (req, res) => {
    const { username } = req.body;

    if (username) {
        try {
            const pool = getPool();
            const [rows] = await pool.execute(
                'SELECT orders FROM orders WHERE username = ?',
                [username]
            );

            if (rows.length > 0 && rows[0].orders) {
                const raw = rows[0].orders;
                let orderItems = [];

                try {
                    if (typeof raw === 'string') {
                        orderItems = JSON.parse(raw);
                    } else if (Buffer.isBuffer(raw)) {
                        orderItems = JSON.parse(raw.toString('utf8'));
                    } else if (typeof raw === 'object') {
                        // MySQL JSON columns can return as parsed objects
                        orderItems = raw;
                    }
                } catch (err) {
                    console.log('Error parsing orders JSON', err);
                    orderItems = [];
                }

                res.status(200).json({ order: orderItems });
            } else {
                res.status(200).json({ order: [] });
            }
        } catch (e) {
            console.log(e);
            res.status(501).json({ msg: "Internal Server Error" });
        }
    } else {
        res.status(400).json({ msg: "Username is required" });
    }
}

module.exports = orders;