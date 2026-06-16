const whatsappService = require('../services/whatsapp.service');
const aiService = require('../services/ai.service');

exports.verifyWebhook = (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === process.env.VERIFY_TOKEN) {
            console.log('WEBHOOK_VERIFIED');
            res.status(200).send(challenge);
        } else {
            res.sendStatus(403);
        }
    }
};

exports.handleWebhook = async (req, res) => {
    const body = req.body;

    if (body.object) {
        if (
            body.entry &&
            body.entry[0].changes &&
            body.entry[0].changes[0].value.messages &&
            body.entry[0].changes[0].value.messages[0]
        ) {
            const message = body.entry[0].changes[0].value.messages[0];
            const from = message.from; // User's phone number
            const msgBody = message.text ? message.text.body : '';

            if (msgBody) {
                console.log(`Received message from ${from}: ${msgBody}`);
                
                try {
                    // Get AI response based on user personality
                    const response = await aiService.generateResponse(from, msgBody);
                    
                    // Send message back via WhatsApp
                    await whatsappService.sendMessage(from, response);
                } catch (error) {
                    console.error('Error processing message:', error);
                }
            }
        }
        res.sendStatus(200);
    } else {
        res.sendStatus(404);
    }
};
