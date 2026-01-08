const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const { getPool } = require("../Database/Connection");
const bcrypt = require('bcrypt');

dotenv.config();

const logIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const pool = getPool();

        const [users] = await pool.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (users.length > 0) {
            const user = users[0];
            const dbPassword = user.password;

            if (await bcrypt.compare(password, dbPassword)) {
                const userData = {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    userName: user.userName,
                    email: user.email,
                    phone: user.phone
                };

                const accessToken = jwt.sign(userData, process.env.ACCESS_SECRET_KEY);
                const refreshToken = jwt.sign(userData, process.env.REFRESH_SECRET_KEY);

                // Save refresh token to database
                await pool.execute(
                    'INSERT INTO tokens (token) VALUES (?)',
                    [refreshToken]
                );

                res.status(200).json({ 
                    msg: "Login Successfull", 
                    accessToken: accessToken, 
                    refreshToken: refreshToken, 
                    username: user.userName, 
                    firstName: user.firstName 
                });
            } else {
                res.status(502).json({ msg: "Enter correct password" });
            }
        } else {
            res.status(501).json({ msg: "User with this email does not exists" });
        }
    } catch (e) {
        console.log(e);
        res.status(503).json({ msg: "Internal Server error" });
    }
}

module.exports = logIn;