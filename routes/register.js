
const express = require('express');

const router = express.Router();

const { sql, poolPromise } = require('../config/db');

// Register API
router.post('/register', async (req, res) => {

    try {

        const name = req.body.name;
        const email = req.body.email;
        const password = req.body.password;

        const pool = await poolPromise;

        await pool.request()
            .input('name', sql.VarChar, name)
            .input('email', sql.VarChar, email)
            .input('password', sql.VarChar, password)
            .query(`
                INSERT INTO Users (Name, Email, Password)
                VALUES (@name, @email, @password)
            `);
            

        res.json({
            success: true,
            message: "User Registered Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Registration Failed"
        });

    }

});

module.exports = router;
