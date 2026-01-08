const { getPool } = require("../Database/Connection");

const fetchProducts = async (req, res) => {
    try {
        const pool = getPool();
        const [rows] = await pool.execute('SELECT * FROM products');
        
        // Transform MySQL rows to match original structure
        const products = rows.map(row => ({
            id: row.id,
            url: row.url,
            detailUrl: row.detailUrl,
            title: {
                shortTitle: row.title_shortTitle,
                longTitle: row.title_longTitle
            },
            price: {
                mrp: row.price_mrp,
                cost: row.price_cost,
                discount: row.price_discount
            },
            quantity: row.quantity,
            description: row.description,
            discount: row.discount,
            tagline: row.tagline
        }));
        
        res.status(200).json({ products: products });
    } catch (e) {
        console.log(e);
        res.status(500).json({ msg: "Error While Fetching Products from MySQL" });
    }
}


module.exports = fetchProducts;