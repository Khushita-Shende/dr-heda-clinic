// --- Appointment Booking & Reminder Logic ---
document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('patientName').value;
    const phone = document.getElementById('patientPhone').value;
    const dateInput = document.getElementById('apptDate').value;
    const time = document.getElementById('apptTime').value;

    // Format date nicely
    const dateObj = new Date(dateInput);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = dateObj.toLocaleDateString('en-US', options);

    // Show Success UI
    const successMsg = document.getElementById('successMessage');
    const details = document.getElementById('successDetails');
    
    details.innerHTML = `<strong>${name}</strong>, your appointment is set for <strong>${formattedDate}</strong> at <strong>${time}</strong> at our Mahalaxmi Apts clinic.`;
    
    successMsg.classList.remove('hidden');
    
    // Simulate API Call for SMS Sending
    console.log(`[SYSTEM] Sending AI Automated SMS Reminder to ${phone}...`);
});

document.getElementById('bookAnother').addEventListener('click', function() {
    document.getElementById('appointmentForm').reset();
    document.getElementById('successMessage').classList.add('hidden');
});

// --- AI Chatbot Logic ---
const chatToggle = document.getElementById('chatToggle');
const chatWindow = document.getElementById('chatWindow');
const closeChat = document.getElementById('closeChat');
const chatInput = document.getElementById('chatInput');
const sendChat = document.getElementById('sendChat');
const chatBody = document.getElementById('chatBody');

// Toggle Chat Window
chatToggle.addEventListener('click', () => {
    chatWindow.classList.remove('hidden');
    chatInput.focus();
});

closeChat.addEventListener('click', () => {
    chatWindow.classList.add('hidden');
});

// Simple Mock Assistant Responses
const aiResponses = {
    "hello": "Hello! I am Dr. Heda's assistant. How can I help you today?",
    "hi": "Hello! How can I assist you with Dr. Heda's schedule or appointments?",
    "appointment": "I can certainly help with that. Please use the booking form above to select a preferred time, or let me know if you have a specific question about availability.",
    "book": "You can easily book a slot using the form on this page. Once confirmed, we will send an instant reminder to your phone.",
    "timing": "Dr. Heda is available from Monday to Saturday. Afternoon hours are 12:00 PM - 3:00 PM, and evening hours are 7:00 PM - 9:00 PM.",
    "fee": "The consultation fee for Dr. Heda is ₹400.",
    "location": "The clinic is located at Mahalaxmi Apartments, Khare Town, Nagpur (Opposite Bhagwaghar Complex).",
    "default": "I'm here to help with any questions about the clinic or appointments. How else can I assist you?"
};

function addMessage(text, type) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', type);
    msgDiv.innerText = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function handleUserMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Add user message
    addMessage(text, 'user-message');
    chatInput.value = '';

    // Determine AI response
    let botResponse = aiResponses["default"];
    const lowerText = text.toLowerCase();
    
    for (const key in aiResponses) {
        if (lowerText.includes(key) && key !== 'default') {
            botResponse = aiResponses[key];
            break;
        }
    }

    // Simulate typing delay
    setTimeout(() => {
        addMessage(botResponse, 'bot-message');
    }, 800);
}

sendChat.addEventListener('click', handleUserMessage);
chatInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') handleUserMessage();
});
