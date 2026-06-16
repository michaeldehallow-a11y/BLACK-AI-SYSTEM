require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const whatsappRoutes = require('./routes/whatsapp.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Basic health check
app.get('/', (req, res) => {
    res.send('WhatsApp AI Bot is running!');
});

// WhatsApp routes
app.use('/webhook', whatsappRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
