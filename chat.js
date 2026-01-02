document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const messageInput = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendMessage');
    const messagesContainer = document.getElementById('messagesContainer');
    const charCount = document.getElementById('charCount');
    const rooms = document.querySelectorAll('.room');
    const clearChatBtn = document.getElementById('clearChat');
    const themeToggle = document.getElementById('toggleTheme');
    
    // Conversation state
    let conversationState = {
        isFirstInteraction: true,
        currentPhase: 'greeting',
        conversationStep: 0,
        currentTopic: null,
        currentRoom: 'general'
    };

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
        
        // Update conversation state
        if (conversationState.isFirstInteraction) {
            conversationState.isFirstInteraction = false;
            conversationState.currentPhase = 'greeting';
            conversationState.conversationStep = 1;
        } else {
            conversationState.conversationStep++;
        }
        
        // Simulate response after 1-2 seconds
        setTimeout(generateResponse, 1000 + Math.random() * 1000, message.toLowerCase());
    }
    
    // Generate appropriate response
    function generateResponse(userMessage) {
        let response = '';
        let nextPhase = conversationState.currentPhase;
        
        // Get current room
        const currentRoom = conversationState.currentRoom;
        
        // Phase 1: Greeting responses (only for first message)
        if (conversationState.conversationStep === 1) {
            if (userMessage.includes('hi') || userMessage.includes('hello') || userMessage.includes('hey')) {
                // Different greetings based on room
                const greetings = {
                    'academics': "Hello! Hai, my name SafeSpace. How's it going, User?",
                    'career': "Hi! My name SafeSpace. What's going on, User?",
                    'relationships': "Hi! My name SafeSpace. How's it going, User?",
                    'venting': "Hi! My name SafeSpace. What's on your mind, User?",
                    'general': "Hi! My name SafeSpace. What's up, User?"
                };
                response = greetings[currentRoom] || greetings.general;
                nextPhase = 'supporting';
            } else {
                // If first message isn't a greeting, still respond appropriately
                response = getRoomSpecificResponse(userMessage, 1, currentRoom);
                if (response) {
                    nextPhase = 'supporting';
                }
            }
        }
        
        // Check for specific conversation flows
        if (!response) {
            // FUTURE ANXIETY CONVERSATION (Venting room)
            if (currentRoom === 'venting') {
                if (conversationState.conversationStep === 2 && 
                    (userMessage.includes('future') || 
                     userMessage.includes('time') || 
                     userMessage.includes('figure things out') ||
                     userMessage.includes('running out'))) {
                    response = "It's normal to feel pressured, but the future isn't a single deadline. Life unfolds in stages, and you don't need to have it all planned perfectly.";
                    conversationState.currentTopic = 'future';
                    nextPhase = 'followup1';
                }
                else if (conversationState.conversationStep === 3 && 
                         conversationState.currentTopic === 'future' &&
                         (userMessage.includes('everyone') || 
                          userMessage.includes('together') || 
                          userMessage.includes('falling behind') ||
                          userMessage.includes('falling'))) {
                    response = "It's easy to think that, but everyone has their own pace. Focus on what you can do today instead of worrying about the whole path.";
                    nextPhase = 'followup2';
                }
                else if (conversationState.conversationStep === 4 && 
                         conversationState.currentTopic === 'future' &&
                         (userMessage.includes('okay') || 
                          userMessage.includes('try') || 
                          userMessage.includes('day by day'))) {
                    response = "That's the best approach. Small steps build confidence and momentum. You're capable of handling whatever comes, User.";
                    nextPhase = 'end';
                }
            }
            
            // ACADEMIC OVERWHELMED CONVERSATION (Academics room)
            else if (currentRoom === 'academics') {
                if (conversationState.conversationStep === 2 && 
                    (userMessage.includes('everything') || 
                     userMessage.includes('too much') || 
                     userMessage.includes('classes') ||
                     userMessage.includes('exams') ||
                     userMessage.includes('assignments') ||
                     userMessage.includes('can\'t handle'))) {
                    response = "Wow, that's a lot! But take a deep breath. Focus on one thing at a time. Tiny steps add up to big progress.";
                    conversationState.currentTopic = 'overwhelmed';
                    nextPhase = 'followup1';
                }
                else if (conversationState.conversationStep === 3 && 
                         conversationState.currentTopic === 'overwhelmed' &&
                         (userMessage.includes('yeah') || 
                          userMessage.includes('maybe') || 
                          userMessage.includes('one subject') ||
                          userMessage.includes('today'))) {
                    response = "Perfect! Celebrate small wins—they matter. You're stronger than you think.";
                    nextPhase = 'followup2';
                }
                else if (conversationState.conversationStep === 4 && 
                         conversationState.currentTopic === 'overwhelmed' &&
                         (userMessage.includes('thanks') || 
                          userMessage.includes('thank') || 
                          userMessage.includes('lighter'))) {
                    response = "Anytime! Keep going, and remember to rest too. Bye for now, take care!";
                    nextPhase = 'end';
                }
            }
            
            // RELATIONSHIP STRESS CONVERSATION (Relationships room)
            else if (currentRoom === 'relationships') {
                if (conversationState.conversationStep === 2 && 
                    (userMessage.includes('drained') || 
                     userMessage.includes('arguing') || 
                     userMessage.includes('partner') ||
                     userMessage.includes('fix it'))) {
                    response = "Arguments can be exhausting. Sometimes it's about taking a pause and understanding each other's perspective before reacting.";
                    conversationState.currentTopic = 'relationship';
                    nextPhase = 'followup1';
                }
                else if (conversationState.conversationStep === 3 && 
                         conversationState.currentTopic === 'relationship' &&
                         (userMessage.includes('yeah') || 
                          userMessage.includes('only one') || 
                          userMessage.includes('trying') ||
                          userMessage.includes('feel like'))) {
                    response = "It can feel lonely, but setting boundaries and communicating your needs clearly can help balance things. You're allowed to prioritize your own well-being too.";
                    nextPhase = 'followup2';
                }
                else if (conversationState.conversationStep === 4 && 
                         conversationState.currentTopic === 'relationship' &&
                         (userMessage.includes('makes sense') || 
                          userMessage.includes('calm down') || 
                          userMessage.includes('talking again'))) {
                    response = "Good plan. Reflection before action often brings clarity. Take your time, User, and handle it one step at a time.";
                    nextPhase = 'end';
                }
            }
            
            // CAREER STRESS CONVERSATION (Career room)
            else if (currentRoom === 'career') {
                if (conversationState.conversationStep === 2 && 
                    (userMessage.includes('stuck') || 
                     userMessage.includes('comparing') || 
                     userMessage.includes('work') ||
                     userMessage.includes('stressing'))) {
                    response = "Comparison is natural, but it rarely helps. Focus on your own growth instead of measuring yourself against others.";
                    conversationState.currentTopic = 'career';
                    nextPhase = 'followup1';
                }
                else if (conversationState.conversationStep === 3 && 
                         conversationState.currentTopic === 'career' &&
                         (userMessage.includes('know') || 
                          userMessage.includes('everyone') || 
                          userMessage.includes('moving ahead') ||
                          userMessage.includes('faster'))) {
                    response = "Remember, progress isn't always visible. Your path might be slower, but it doesn't mean it's wrong. Take small steps and celebrate your wins.";
                    nextPhase = 'followup2';
                }
                else if (conversationState.conversationStep === 4 && 
                         conversationState.currentTopic === 'career' &&
                         (userMessage.includes('yeah') || 
                          userMessage.includes('guess') || 
                          userMessage.includes('hard on myself'))) {
                    response = "Exactly. Consistency and patience matter more than speed. Keep at it, User, and trust your journey.";
                    nextPhase = 'end';
                }
            }
            
            // PRESENTATION ANXIETY CONVERSATION (General or Academics room)
            else if (currentRoom === 'general' || currentRoom === 'academics') {
                if (conversationState.conversationStep === 2 && 
                    (userMessage.includes('presentation') || 
                     userMessage.includes('nervous') || 
                     userMessage.includes('shake') ||
                     userMessage.includes('tomorrow'))) {
                    response = "I get it, that's scary. But hey, remember—you know your stuff! Practice once or twice, and you'll feel more confident.";
                    conversationState.currentTopic = 'presentation';
                    nextPhase = 'followup1';
                }
                else if (conversationState.conversationStep === 3 && 
                         conversationState.currentTopic === 'presentation' &&
                         (userMessage.includes('yeah') || 
                          userMessage.includes('maybe') || 
                          userMessage.includes('rehearse') ||
                          userMessage.includes('mirror'))) {
                    response = "Exactly! Visualize success and take deep breaths. You're going to do great, just trust yourself.";
                    nextPhase = 'followup2';
                }
                else if (conversationState.conversationStep === 4 && 
                         conversationState.currentTopic === 'presentation' &&
                         (userMessage.includes('thanks') || 
                          userMessage.includes('thank') || 
                          userMessage.includes('calmer'))) {
                    response = "Happy to help! You'll crush it tomorrow. Bye for now, and good luck!";
                    nextPhase = 'end';
                }
            }
        }
        
        // Default response if no specific flow matched
        if (!response) {
            response = getDefaultResponse(userMessage, currentRoom);
        }
        
        // Update conversation phase
        conversationState.currentPhase = nextPhase;
        
        // Create and display response
        const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        const responseDiv = document.createElement('div');
        responseDiv.className = 'message received';
        
        responseDiv.innerHTML = `
            <div class="message-sender">SafeSpace</div>
            <div class="message-content">
                <p>${response}</p>
            </div>
            <div class="message-time">${timestamp}</div>
        `;
        
        messagesContainer.appendChild(responseDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    // Get default response for unmatched patterns
    function getDefaultResponse(userMessage, room) {
        const defaultResponses = {
            'academics': [
                "Academic stress can feel overwhelming. What's one small thing you can focus on right now?",
                "It's okay to feel stressed about studies. Remember to take breaks and be kind to yourself.",
                "You're not alone in feeling academic pressure. What's the most pressing concern for you?"
            ],
            'career': [
                "Career stress is challenging. What's one small step you can take today?",
                "It's normal to feel uncertain about career paths. Every experience teaches you something.",
                "Remember that career journeys aren't always straight lines. Progress happens in many forms."
            ],
            'relationships': [
                "Relationship stress can be complex. It's okay to take time to figure things out.",
                "Communication in relationships takes practice. Be patient with yourself and others.",
                "Setting healthy boundaries is important in any relationship. What do you need right now?"
            ],
            'venting': [
                "Thanks for sharing. Sometimes just expressing your thoughts can help.",
                "I hear you. It's okay to feel this way. What else is on your mind?",
                "Venting can be a healthy way to process emotions. You're allowed to express your frustrations."
            ],
            'general': [
                "Thanks for sharing. I'm here to listen if you'd like to talk more.",
                "I appreciate you opening up. What's been on your mind lately?",
                "That sounds challenging. Would you like to share more about it?"
            ]
        };
        
        const responses = defaultResponses[room] || defaultResponses.general;
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    // Get room-specific response for step 1 (if user doesn't start with hi)
    function getRoomSpecificResponse(userMessage, step, room) {
        if (step === 1) {
            const directResponses = {
                'academics': [
                    "Hello! I'm SafeSpace. What academic stress are you dealing with today?",
                    "Hi there! I'm SafeSpace. What's on your mind about your studies?"
                ],
                'career': [
                    "Hello! I'm SafeSpace. How's your career journey going?",
                    "Hi! I'm SafeSpace. What career challenges are you facing?"
                ],
                'relationships': [
                    "Hello! I'm SafeSpace. How are things in your relationships?",
                    "Hi! I'm SafeSpace. What's happening in your relationships?"
                ],
                'venting': [
                    "Hello! I'm SafeSpace. What would you like to vent about today?",
                    "Hi! I'm SafeSpace. What's on your mind that you need to get off your chest?"
                ],
                'general': [
                    "Hello! I'm SafeSpace. What's going on with you today?",
                    "Hi! I'm SafeSpace. What's on your mind?"
                ]
            };
            const responses = directResponses[room] || directResponses.general;
            return responses[Math.floor(Math.random() * responses.length)];
        }
        return null;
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
            
            // Update current room
            conversationState.currentRoom = roomName;
            
            // Update chat header
            document.querySelector('.room-info h2').innerHTML = `
                <i class="fas fa-${getRoomIcon(roomName)}"></i> ${roomSpan}
            `;
            
            // Show room switched message
            const systemMsg = document.createElement('div');
            systemMsg.className = 'message system';
            
            const roomDescriptions = {
                'academics': 'Discuss academic stress, exams, assignments, and study pressure',
                'career': 'Talk about career stress, work challenges, and professional growth',
                'relationships': 'Share relationship stress, conflicts, and interpersonal issues',
                'venting': 'Vent about future anxiety, life stress, and general worries',
                'general': 'General stress and life challenges'
            };
            
            systemMsg.innerHTML = `
                <div class="message-content">
                    <p>You joined the <strong>${roomSpan}</strong> room. ${roomDescriptions[roomName] || 'SafeSpace is here to help.'}</p>
                </div>
                <div class="message-time">Just now</div>
            `;
            
            messagesContainer.appendChild(systemMsg);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            
            // Reset conversation state for new room
            conversationState = {
                isFirstInteraction: true,
                currentPhase: 'greeting',
                conversationStep: 0,
                currentTopic: null,
                currentRoom: roomName
            };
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
            
            // Reset conversation state
            conversationState = {
                isFirstInteraction: true,
                currentPhase: 'greeting',
                conversationStep: 0,
                currentTopic: null,
                currentRoom: 'general'
            };
            
            // Add welcome message
            const welcomeMsg = document.createElement('div');
            welcomeMsg.className = 'message system';
            welcomeMsg.innerHTML = `
                <div class="message-content">
                    <p>Welcome to SafeSpace! Select a room above to start talking about your stress. All conversations are anonymous.</p>
                </div>
                <div class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
            `;
            messagesContainer.appendChild(welcomeMsg);
            
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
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
    
    // Add welcome message
    const welcomeMsg = document.createElement('div');
    welcomeMsg.className = 'message system';
    welcomeMsg.innerHTML = `
        <div class="message-content">
            <p>Welcome to SafeSpace! Select a room above to start talking about your stress. All conversations are anonymous.</p>
        </div>
        <div class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
    `;
    messagesContainer.appendChild(welcomeMsg);
    
    // Auto-scroll to bottom on load
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});

/* =============================== */
/* MOBILE NAV TOGGLE FIX */
/* =============================== */

const menuToggle = document.getElementById("menuToggle");
        const navLinks = document.querySelector(".nav-links");
        const menuIcon = document.getElementById("menuIcon");

        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("mobile-active");

            if (navLinks.classList.contains("mobile-active")) {
                menuIcon.classList.remove("fa-bars");
                menuIcon.classList.add("fa-times"); // ❌ close icon
            } else {
                menuIcon.classList.remove("fa-times");
                menuIcon.classList.add("fa-bars"); // ☰ menu icon
            }
        });

        // Close menu when clicking a link
        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("mobile-active");
                menuIcon.classList.remove("fa-times");
                menuIcon.classList.add("fa-bars");
            });
        });
