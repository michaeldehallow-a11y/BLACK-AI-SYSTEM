const axios = require('axios');

exports.sendMessage = async (to, text) => {
    try {
        const url = `https://graph.facebook.com/${process.env.API_VERSION}/${process.env.PHONE_NUMBER_ID}/messages`;
        const data = {
            messaging_product: 'whatsapp',
            to: to,
            text: { body: text },
        };
        const headers = {
            'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
            'Content-Type': 'application/json',
        };

        const response = await axios.post(url, data, { headers });
        return response.data;
    } catch (error) {
        console.error('WhatsApp API Error:', error.response ? error.response.data : error.message);
        throw error;
    }
};
