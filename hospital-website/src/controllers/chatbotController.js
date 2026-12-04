const { Configuration, OpenAIApi } = require('openai');
const config = require('../config/config');

const configuration = new Configuration({
    apiKey: config.openai.apiKey,
});
const openai = new OpenAIApi(configuration);

// Predefined responses for common queries
const predefinedResponses = {
    appointment: {
        keywords: ['appointment', 'book', 'schedule', 'consultation'],
        response: 'To book an appointment, please visit our appointment booking page or call us at +1 234 567 8900. You can also use our online booking system for your convenience.'
    },
    emergency: {
        keywords: ['emergency', 'urgent', 'critical', 'help'],
        response: 'For medical emergencies, please call our emergency hotline immediately at +1 234 567 8900. Our emergency department is open 24/7.'
    },
    location: {
        keywords: ['location', 'address', 'where', 'directions'],
        response: 'We are located at 123 Healthcare Street, Medical District, City, State 12345. You can find detailed directions on our contact page.'
    },
    insurance: {
        keywords: ['insurance', 'coverage', 'payment', 'cost'],
        response: 'We accept most major insurance providers. Please contact our billing department at billing@hospital.com for specific insurance-related queries.'
    }
};

const chatbotController = {
    async handleMessage(req, res) {
        try {
            const { message } = req.body;

            // Check for predefined responses first
            const predefinedResponse = checkPredefinedResponses(message);
            if (predefinedResponse) {
                return res.json({ response: predefinedResponse });
            }

            // If no predefined response, use OpenAI
            const completion = await openai.createChatCompletion({
                model: "gpt-4",
                messages: [
                    {
                        role: "system",
                        content: "You are a helpful medical assistant for a hospital. Provide accurate, concise, and professional responses. If the query is medical-related, always recommend consulting a healthcare professional for specific advice."
                    },
                    {
                        role: "user",
                        content: message
                    }
                ],
                max_tokens: 150,
                temperature: 0.7,
            });

            const response = completion.data.choices[0].message.content;
            res.json({ response });
        } catch (error) {
            console.error('Chatbot Error:', error);
            res.status(500).json({
                response: 'I apologize, but I encountered an error. Please try again or contact our support team.'
            });
        }
    }
};

function checkPredefinedResponses(message) {
    const lowerMessage = message.toLowerCase();
    
    for (const category in predefinedResponses) {
        const { keywords, response } = predefinedResponses[category];
        if (keywords.some(keyword => lowerMessage.includes(keyword))) {
            return response;
        }
    }
    
    return null;
}

module.exports = chatbotController; 