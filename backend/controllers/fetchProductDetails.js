const { getPool } = require("../Database/Connection");

const fetchProductDetails = async (req, res) => {
    const { id } = req.body;

    try {
        const pool = getPool();
        const [rows] = await pool.execute(
            'SELECT * FROM products WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ msg: "Product not found" });
        }

        const data = rows[0];
        const productDetails = {
            id: data.id,
            url: data.url,
            detailUrl: data.detailUrl,
            title: {
                shortTitle: data.title_shortTitle,
                longTitle: data.title_longTitle
            },
            price: {
                mrp: data.price_mrp,
                cost: data.price_cost,
                discount: data.price_discount
            },
            quantity: data.quantity,
            description: data.description,
            discount: data.discount,
            tagline: data.tagline
        };

        res.status(200).json({ productDetails: productDetails });
    } catch (e) {
        console.log(e);
        res.status(501).json({ msg: "Error in fetching Data" });
    }
}

module.exports = fetchProductDetails;