document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const messageInput = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendMessage');
    const messagesContainer = document.getElementById('messagesContainer');
    const charCount = document.getElementById('charCount');
    const rooms = document.querySelectorAll('.room');
    const clearChatBtn = document.getElementById('clearChat');
    const themeToggle = document.getElementById('toggleTheme');
    
    // Update character count
    messageInput.addEventListener('input', function() {
        const length = this.value.length;
        charCount.textContent = `${length}/500`;
        
        if (length > 450) {
            charCount.style.color = '#e53e3e';
        } else if (length > 400) {
            charCount.style.color = '#ed8936';
        } else {
            charCount.style.color = '#666';
        }
    });
    
    // Send message function
    function sendMessage() {
        const message = messageInput.value.trim();
        
        if (message.length < 1) {
            alert('Please type a message before sending.');
            return;
        }
        
        if (message.length > 500) {
            alert('Message is too long. Maximum 500 characters.');
            return;
        }
        
        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message sent';
        
        const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.innerHTML = `
            <div class="message-sender">You</div>
            <div class="message-content">
                <p>${message}</p>
            </div>
            <div class="message-time">${timestamp}</div>
        `;
        
        // Add to messages container
        messagesContainer.appendChild(messageDiv);
        
        // Clear input
        messageInput.value = '';
        charCount.textContent = '0/500';
        charCount.style.color = '#666';
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Simulate response after 1-3 seconds
        setTimeout(simulateResponse, 1000 + Math.random() * 2000);
    }
    
    // Simulate anonymous response
    function simulateResponse() {
        const responses = [
            "I understand how you feel. You're not alone.",
            "Thanks for sharing that. It takes courage to open up.",
            "I'm going through something similar. It helps to talk about it.",
            "Remember to take care of yourself today. Small steps matter.",
            "That sounds really tough. I'm here to listen if you need to talk more.",
            "You're stronger than you think. Thanks for being part of this community."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        const anonymousId = `Anonymous #${String.fromCharCode(65+Math.floor(Math.random()*26))}${Math.floor(Math.random()*90+10)}`;
        const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        const responseDiv = document.createElement('div');
        responseDiv.className = 'message received';
        
        responseDiv.innerHTML = `
            <div class="message-sender">${anonymousId}</div>
            <div class="message-content">
                <p>${randomResponse}</p>
            </div>
            <div class="message-time">${timestamp}</div>
        `;
        
        messagesContainer.appendChild(responseDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    // Send message on button click
    sendButton.addEventListener('click', sendMessage);
    
    // Send message on Ctrl+Enter
    messageInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.ctrlKey) {
            sendMessage();
        }
    });
    
    // Room switching
    rooms.forEach(room => {
        room.addEventListener('click', function() {
            // Remove active class from all rooms
            rooms.forEach(r => r.classList.remove('active'));
            
            // Add active class to clicked room
            this.classList.add('active');
            
            // Get room name
            const roomName = this.getAttribute('data-room');
            const roomSpan = this.querySelector('span:not(.room-count)').textContent;
            
            // Update chat header
            document.querySelector('.room-info h2').innerHTML = `
                <i class="fas fa-${getRoomIcon(roomName)}"></i> ${roomSpan}
            `;
            
            // Show room switched message
            const systemMsg = document.createElement('div');
            systemMsg.className = 'message system';
            systemMsg.innerHTML = `
                <div class="message-content">
                    <p>You joined the <strong>${roomSpan}</strong> room. This chat is now anonymous.</p>
                </div>
                <div class="message-time">Just now</div>
            `;
            
            messagesContainer.appendChild(systemMsg);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        });
    });
    
    // Get room icon
    function getRoomIcon(room) {
        const icons = {
            'general': 'hands-helping',
            'academics': 'graduation-cap',
            'career': 'briefcase',
            'relationships': 'heart',
            'venting': 'wind'
        };
        return icons[room] || 'comments';
    }
    
    // Clear chat
    clearChatBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all messages?')) {
            // Keep only the system welcome message
            const systemMsg = messagesContainer.querySelector('.message.system');
            messagesContainer.innerHTML = '';
            if (systemMsg) {
                messagesContainer.appendChild(systemMsg);
            } else {
                // Add new system message if none exists
                const newSystemMsg = document.createElement('div');
                newSystemMsg.className = 'message system';
                newSystemMsg.innerHTML = `
                    <div class="message-content">
                        <p>Chat cleared. Welcome to the anonymous chat!</p>
                    </div>
                    <div class="message-time">Just now</div>
                `;
                messagesContainer.appendChild(newSystemMsg);
            }
        }
    });
    
    // Toggle theme
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        const icon = this.querySelector('i');
        
        if (document.body.classList.contains('dark-theme')) {
            icon.className = 'fas fa-sun';
            this.setAttribute('title', 'Switch to Light Theme');
        } else {
            icon.className = 'fas fa-moon';
            this.setAttribute('title', 'Switch to Dark Theme');
        }
    });
    
    // Auto-scroll to bottom on load
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});