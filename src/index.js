console.log("FILE STARTED");

const express = require('express');
const cors = require('cors');

const pickupsRouter = require('./routes/pickups');
const impactRouter = require('./routes/impact');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/pickups', pickupsRouter);
app.use('/api/impact', impactRouter);

app.get('/', (req, res) => {
    res.send('Backend is running 🚀');
});

app.listen(4000, () => {
    console.log('Server running on port 4000');
});