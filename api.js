const GEMINI_API_KEY = 'AIzaSyAY7_5hVaMdRo9XO4eGXnZaPqDX4reYCcs';
const GEMINI_MODEL = 'gemini-1.5-flash';
// Reverting to v1beta as it is the standard for 1.5-flash in many regions, 
// but adding a console log to track exactly what's being sent.
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

async function geminiChat(inputText, callback) {
    console.log(`RAJAUDA_AI: Sending request to ${GEMINI_MODEL} via v1beta...`);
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
                        Always provide clear and accurate information related to Class 11 subjects (English, Nepali, Computer Science, Economics, Social Studies, Accountancy).
                        Keep responses concise but high-quality.
                        
                        Current request: ${inputText}`
                    }]
                }]
            })
        });

        if (!response.ok) {
            const errData = await response.json();
            console.error('API_ERROR_OBJECT:', errData);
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
        // Better error message for the user
        let msg = error.message;
        if (msg.includes("not found")) msg = "Model synchronization failed. This usually means the API key lacks permissions for 'gemini-1.5-flash'.";
        callback(`System error: ${msg}. Please consult the admin.`);
    }
}

// Global hook
window.geminiChat = geminiChat;
