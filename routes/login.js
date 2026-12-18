
const express = require('express');

const router = express.Router();

const { sql, poolPromise } = require('../config/db');

// Login API
router.post('/login', async (req, res) => {

    try {

        const email = req.body.email;
        const password = req.body.password;

        const pool = await poolPromise;

        const result = await pool.request()
            .input('email', sql.VarChar, email)
            .input('password', sql.VarChar, password)
            .query(`
                SELECT * FROM Users
                WHERE Email = @email
                AND Password = @password
            `);

        if (result.recordset.length > 0) {

            res.json({
                success: true,
                message: "Login Successful",
                user: result.recordset[0]
            });

        } else {

            res.json({
                success: false,
                message: "Invalid Email or Password"
            });

        }

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

});


module.exports = router;
