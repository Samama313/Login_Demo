const express = require('express');
const app = express();

app.use(express.json());

app.use('/api', require('./routes/login'));
app.use('/api', require('./routes/register'));
app.use('/api', require('./routes/transactions'));

app.listen(3000, () => console.log('Server running on port 3000'));