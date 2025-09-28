// Elements
const micButton = document.getElementById('mic-button');
const feedbackPanel = document.getElementById('feedback-panel');
const closePanel = document.getElementById('close-panel');
const commandText = document.getElementById('command-text');
const statusText = document.getElementById('status-text');

// Web Speech API
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = 'en-US';
recognition.interimResults = false;
recognition.maxAlternatives = 1;

let isListening = false;

// Mic Button Click
micButton.addEventListener('click', () => {
    if (!isListening) {
        startListening();
    } else {
        stopListening();
    }
});

// Close Feedback Panel
closePanel.addEventListener('click', () => {
    feedbackPanel.classList.remove('active');
    setTimeout(() => feedbackPanel.classList.add('hidden'), 300);
});

// Start Listening
function startListening() {
    micButton.classList.add('active');
    feedbackPanel.classList.remove('hidden');
    feedbackPanel.classList.add('active');
    isListening = true;
    recognition.start();
    statusText.textContent = 'Listening...';
}

// Stop Listening
function stopListening() {
    micButton.classList.remove('active');
    isListening = false;
    recognition.stop();
}

// Speech Recognition Events
recognition.onresult = (event) => {
    const command = event.results[0][0].transcript.toLowerCase();
    commandText.textContent = `'${command}'`;
    processCommand(command);
    stopListening();
};

recognition.onerror = (event) => {
    statusText.textContent = `Error: ${event.error}`;
    feedbackPanel.style.border = '2px solid red';
    stopListening();
};

recognition.onend = () => {
    if (isListening) recognition.start(); // Continuous listening (optional)
};

// Process Voice Commands (Example Logic)
function processCommand(command) {
    if (command.includes('next slide')) {
        statusText.textContent = 'Moving to next slide';
        // Add PowerPoint API call here (e.g., Office.context.document)
    } else if (command.includes('add chart')) {
        statusText.textContent = 'Inserting chart';
    } else {
        statusText.textContent = 'Command not recognized';
        feedbackPanel.style.border = '2px solid red';
    }
    setTimeout(() => {
        feedbackPanel.classList.remove('active');
        setTimeout(() => feedbackPanel.classList.add('hidden'), 300);
    }, 3000); // Auto-hide after 3 seconds
}