
const sql = require('mssql');

const config = {
    user: 'sa',
    password: '123',
    server: 'Samama',
    database: 'LoginDB',

    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

const poolPromise = sql.connect(config)
    .then(pool => {
        console.log('Database Connected Successfully!');
        return pool;
    })
    .catch(err => {
        console.log('Database Connection Failed:', err);
        throw err;
    });

module.exports = {
    sql,
    poolPromise
};
