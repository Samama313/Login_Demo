const router = require('express').Router();
const { poolPromise } = require('../config/db');

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const pool = await poolPromise;

        const result = await pool.query`
            SELECT UserID, Name, Email FROM Users
            WHERE Email = ${email} AND Password = ${password}`;

        const user = result.recordset[0];

        if (user) {
            res.json({ success: true, message: 'Login Successful', user });
        } else {
            res.json({ success: false, message: 'Invalid Email or Password' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

module.exports = router;