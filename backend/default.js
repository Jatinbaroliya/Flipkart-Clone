const products = require("./constants/data");
const { getPool } = require("./Database/Connection");

const defaultData = async () => {
    try {
        const pool = getPool();
        
        // Check if products already exist
        const [existingProducts] = await pool.execute('SELECT COUNT(*) as count FROM products');
        
        if (existingProducts[0].count > 0) {
            console.log("Products already exist, skipping default data insertion");
            return;
        }

        // Insert products one by one
        for (const product of products) {
            await pool.execute(
                `INSERT INTO products (id, url, detailUrl, title_shortTitle, title_longTitle, price_mrp, price_cost, price_discount, quantity, description, discount, tagline) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    product.id,
                    product.url,
                    product.detailUrl,
                    product.title.shortTitle,
                    product.title.longTitle,
                    product.price.mrp,
                    product.price.cost,
                    product.price.discount,
                    product.quantity,
                    product.description,
                    product.discount,
                    product.tagline
                ]
            );
        }
        
        console.log("Default Products inserted successfully");
    } catch (e) {
        console.log(`error inserting default data ${e}`);
    }
}

module.exports = defaultData;