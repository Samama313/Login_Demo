
const express = require('express');

const app = express();

app.use(express.json());

// Database
const { poolPromise } = require('./config/db');

// Routes

const loginRoutes = require('./routes/login');
const registerRoutes = require('./routes/register');

// Register routes with server
app.use('/api', loginRoutes);
app.use('/api', registerRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});


