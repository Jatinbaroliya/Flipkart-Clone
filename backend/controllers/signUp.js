const { getPool } = require("../Database/Connection");
const bcrypt = require('bcrypt');
const saltRounds = 10;

const signUp = async (req, res) => {
    const formValues = req.body;
    formValues.userName = formValues.userName.toLowerCase();
    
    try {
        // Hash password before any logging or database operations
        formValues.password = await bcrypt.hash(formValues.password, saltRounds);
        
        const pool = getPool();
        
        // Check if email exists
        const [emailCheck] = await pool.execute(
            'SELECT id FROM users WHERE email = ?',
            [formValues.email]
        );
        
        // Check if username exists
        const [usernameCheck] = await pool.execute(
            'SELECT id FROM users WHERE userName = ?',
            [formValues.userName]
        );
        
        // Check if phone exists
        const [phoneCheck] = await pool.execute(
            'SELECT id FROM users WHERE phone = ?',
            [formValues.phone]
        );

        if (emailCheck.length > 0) {
            return res.status(500).json({ msg: "User with this email already exists" });
        } else if (usernameCheck.length > 0) {
            return res.status(500).json({ msg: "Username already taken" });
        } else if (phoneCheck.length > 0) {
            return res.status(500).json({ msg: "Phone number already taken" });
        } else {
            // Insert new user
            await pool.execute(
                'INSERT INTO users (firstName, lastName, userName, email, password, phone) VALUES (?, ?, ?, ?, ?, ?)',
                [formValues.firstName, formValues.lastName, formValues.userName, formValues.email, formValues.password, formValues.phone]
            );
            res.status(200).json({ msg: "Sign Up Successfull" });
        }
    } catch (e) {
        console.log(`database error ${e}`);
        res.status(500).json({ msg: "Internal Server Error" });
    }
}




module.exports =  signUp;