const router = require('express').Router();
const { poolPromise } = require('../config/db');

router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.json({ success: false, message: 'fill all fields' });
    }

    try {
        const pool = await poolPromise;

        const result = await pool.query`
            INSERT INTO Users (Name, Email, Password)
            SELECT ${name}, ${email}, ${password}
            WHERE NOT EXISTS (SELECT 1 FROM Users WHERE Email = ${email})`;

        if (result.rowsAffected[0] > 0) {
            res.json({ success: true, message: 'User Registered Successfully' });
        } else {
            res.json({ success: false, message: 'Email already registered' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Registration Failed' });
    }
});

module.exports = router;