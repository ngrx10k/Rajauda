const GEMINI_API_KEY = 'AIzaSyAY7_5hVaMdRo9XO4eGXnZaPqDX4reYCcs';
const GEMINI_MODEL = 'gemini-1.5-flash';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

async function geminiChat(inputText, callback) {
    console.log("RAJAUDA_AI: Processing request...");
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `You are Rajauda AI, a helpful, futuristic, and premium educational assistant for Class 11 students. 
                        Your tone is encouraging, professional, and sophisticated. 
                        Always provide clear and accurate information related to Class 11 subjects like Physics, Chemistry, Maths, Biology, and Computer Science.
                        Keep responses concise but high-quality.
                        
                        Current request: ${inputText}`
                    }]
                }]
            })
        });

        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error?.message || "AI_GATEWAY_REJECTION");
        }

        const data = await response.json();

        if (data.candidates && data.candidates[0].content && data.candidates[0].content.parts) {
            const botResponse = data.candidates[0].content.parts[0].text;
            callback(botResponse);
        } else {
            console.error('INVALID_GEMINI_PAYLOAD:', data);
            callback("I apologize, I encountered a sync error in my logic core. Please try again.");
        }
    } catch (error) {
        console.error('GEMINI_API_CRITICAL:', error);
        callback(`System error: ${error.message}. Please verify your network and AI API key.`);
    }
}

// Global hook
window.geminiChat = geminiChat;
