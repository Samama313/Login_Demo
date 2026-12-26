const router = require('express').Router();
const { poolPromise } = require('../config/db');

async function run(res, action) {
    try {
        const pool = await poolPromise;
        const result = await action(pool);
        res.json({ success: true, data: result.recordset || [] });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
}

router.get('/transactions', (req, res) => run(res, pool => pool.query`
    SELECT * FROM Transactions
    WHERE UserId = ${req.query.userId} ORDER BY Id DESC`));

router.post('/transactions', (req, res) => run(res, pool => pool.query`
    INSERT INTO Transactions (UserId, Title, Amount, Type)
    VALUES (${req.body.userId}, ${req.body.title}, ${req.body.amount}, ${req.body.type})`));

router.put('/transactions/:id', (req, res) => run(res, pool => pool.query`
    UPDATE Transactions
    SET Title = ${req.body.title}, Amount = ${req.body.amount}, Type = ${req.body.type}
    WHERE Id = ${req.params.id} AND UserId = ${req.body.userId}`));

router.delete('/transactions/:id', (req, res) => run(res, pool => pool.query`
    DELETE FROM Transactions
    WHERE Id = ${req.params.id} AND UserId = ${req.query.userId}`));

module.exports = router;