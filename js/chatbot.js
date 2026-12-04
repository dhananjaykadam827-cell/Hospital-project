// Chatbot Component
class Chatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.init();
    }

    init() {
        // Create chatbot container
        this.container = document.createElement('div');
        this.container.className = 'chatbot-container';
        this.container.innerHTML = `
            <div class="chatbot-header">
                <h3>Hospital Assistant</h3>
                <button class="chatbot-toggle">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="chatbot-messages"></div>
            <div class="chatbot-input">
                <input type="text" placeholder="Type your message...">
                <button class="send-message">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        `;

        // Add to DOM
        document.getElementById('chatbot-root').appendChild(this.container);

        // Initialize event listeners
        this.initEventListeners();

        // Add welcome message
        this.addMessage('bot', 'Hello! I\'m your hospital assistant. How can I help you today?');
    }

    initEventListeners() {
        // Toggle chatbot
        const toggleBtn = this.container.querySelector('.chatbot-toggle');
        toggleBtn.addEventListener('click', () => this.toggle());

        // Send message
        const sendBtn = this.container.querySelector('.send-message');
        const input = this.container.querySelector('input');
        
        sendBtn.addEventListener('click', () => this.handleSendMessage());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSendMessage();
            }
        });
    }

    toggle() {
        this.isOpen = !this.isOpen;
        this.container.classList.toggle('open');
        if (this.isOpen) {
            this.container.querySelector('input').focus();
        }
    }

    async handleSendMessage() {
        const input = this.container.querySelector('input');
        const message = input.value.trim();
        
        if (!message) return;

        // Add user message
        this.addMessage('user', message);
        input.value = '';

        try {
            // Show typing indicator
            this.showTypingIndicator();

            // Send message to backend
            const response = await fetch('/api/chatbot/message', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message })
            });

            const data = await response.json();

            // Remove typing indicator
            this.removeTypingIndicator();

            // Add bot response
            this.addMessage('bot', data.response);
        } catch (error) {
            this.removeTypingIndicator();
            this.addMessage('bot', 'Sorry, I\'m having trouble connecting to the server. Please try again later.');
        }
    }

    addMessage(type, content) {
        const messagesContainer = this.container.querySelector('.chatbot-messages');
        const messageElement = document.createElement('div');
        messageElement.className = `chatbot-message ${type}`;
        messageElement.innerHTML = `
            <div class="message-content">
                <p>${this.escapeHtml(content)}</p>
                <span class="message-time">${this.getCurrentTime()}</span>
            </div>
        `;
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    showTypingIndicator() {
        const messagesContainer = this.container.querySelector('.chatbot-messages');
        const typingElement = document.createElement('div');
        typingElement.className = 'chatbot-message bot typing';
        typingElement.innerHTML = `
            <div class="message-content">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        messagesContainer.appendChild(typingElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    removeTypingIndicator() {
        const typingElement = this.container.querySelector('.typing');
        if (typingElement) {
            typingElement.remove();
        }
    }

    getCurrentTime() {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Chatbot();
}); 