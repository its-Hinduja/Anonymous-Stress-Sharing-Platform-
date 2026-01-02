document.addEventListener('DOMContentLoaded', function() {
    // Modal Elements
    const breathingModal = document.getElementById('breathingModal');
    const groundingModal = document.getElementById('groundingModal');
    const hotlinesModal = document.getElementById('hotlinesModal');
    const selfcareModal = document.getElementById('selfcareModal');
    
    // Quick Help Buttons
    const breathingCard = document.getElementById('breathingCard');
    const groundingCard = document.getElementById('groundingCard');
    const showHotlinesBtn = document.getElementById('showHotlinesBtn');
    const selfCareBtn = document.getElementById('selfCareBtn');
    
    // Breathing Exercise Elements
    const startBreathingBtn = document.getElementById('startBreathingBtn');
    const pauseBreathingBtn = document.getElementById('pauseBreathingBtn');
    const resetBreathingBtn = document.getElementById('resetBreathingBtn');
    const breathingCircle = document.getElementById('breathingCircle');
    const countdown = document.getElementById('countdown');
    const breathingSteps = document.querySelectorAll('.exercise-steps .step');
    
    // Grounding Exercise Elements
    const groundingSteps = document.querySelectorAll('.grounding-step');
    const prevGroundingBtn = document.getElementById('prevGroundingBtn');
    const nextGroundingBtn = document.getElementById('nextGroundingBtn');
    const resetGroundingBtn = document.getElementById('resetGroundingBtn');
    const groundingCompletion = document.getElementById('groundingCompletion');
    
    // Self-Care Generator Elements
    const categoryBtns = document.querySelectorAll('.category-btn');
    const generateIdeaBtn = document.getElementById('generateIdeaBtn');
    const saveIdeaBtn = document.getElementById('saveIdeaBtn');
    const ideaTitle = document.getElementById('ideaTitle');
    const ideaDescription = document.getElementById('ideaDescription');
    const ideaDetails = document.getElementById('ideaDetails');
    const ideaIcon = document.getElementById('ideaIcon');
    const savedIdeasList = document.getElementById('savedIdeasList');
    
    // More Tips Button
    const moreTipsBtn = document.getElementById('moreTipsBtn');
    
    // State Variables
    let breathingInterval;
    let breathingPhase = 'in'; // 'in', 'hold', 'out'
    let breathingSeconds = 4;
    let isBreathingActive = false;
    
    let currentGroundingStep = 1;
    let currentSelfCareCategory = 'quick';
    
    // Self-Care Ideas Database
    const selfCareIdeas = {
        quick: [
            {
                title: "Deep Breathing",
                description: "Take 5 deep, slow breaths",
                details: "Inhale for 4 seconds, hold for 4, exhale for 6. Focus on your breath.",
                icon: "fas fa-wind"
            },
            {
                title: "Stretch Break",
                description: "Stand up and stretch for 2 minutes",
                details: "Reach for the sky, touch your toes, roll your shoulders.",
                icon: "fas fa-child"
            },
            {
                title: "Hydrate",
                description: "Drink a glass of water",
                details: "Dehydration can affect mood. Keep a water bottle nearby.",
                icon: "fas fa-tint"
            },
            {
                title: "Positive Affirmation",
                description: "Repeat a kind statement to yourself",
                details: "Example: 'I am doing my best, and that is enough.'",
                icon: "fas fa-comment-heart"
            }
        ],
        physical: [
            {
                title: "Go for a Walk",
                description: "10-minute walk outside",
                details: "Notice three things in nature. Feel the air on your skin.",
                icon: "fas fa-walking"
            },
            {
                title: "Gentle Yoga",
                description: "5 simple yoga poses",
                details: "Child's pose, cat-cow, downward dog, mountain pose, forward fold.",
                icon: "fas fa-spa"
            },
            {
                title: "Dance Break",
                description: "Dance to one favorite song",
                details: "No need to be perfect. Just move your body freely.",
                icon: "fas fa-music"
            },
            {
                title: "Progressive Relaxation",
                description: "Tense and relax muscle groups",
                details: "Start from toes, work up to face. Hold tension for 5 seconds.",
                icon: "fas fa-bed"
            }
        ],
        mental: [
            {
                title: "Mindful Coloring",
                description: "Color for 10 minutes",
                details: "Focus on the colors and patterns. Don't worry about perfection.",
                icon: "fas fa-palette"
            },
            {
                title: "Read Something Fun",
                description: "Read for 15 minutes",
                details: "Choose something light - comics, poetry, or a magazine.",
                icon: "fas fa-book-open"
            },
            {
                title: "Puzzle Time",
                description: "Solve a puzzle or riddle",
                details: "Crossword, sudoku, or brain teaser apps work great.",
                icon: "fas fa-puzzle-piece"
            },
            {
                title: "Learn Something New",
                description: "Watch an educational video",
                details: "TED Talks, documentary clips, or skill tutorials.",
                icon: "fas fa-graduation-cap"
            }
        ],
        emotional: [
            {
                title: "Gratitude List",
                description: "Write 3 things you're grateful for",
                details: "They can be small - a warm drink, a sunny day, a kind text.",
                icon: "fas fa-heart"
            },
            {
                title: "Feelings Check-in",
                description: "Name your emotions without judgment",
                details: "Use an emotions wheel if needed. All feelings are valid.",
                icon: "fas fa-smile"
            },
            {
                title: "Comfort Movie",
                description: "Watch a comforting movie scene",
                details: "Choose a scene that always makes you feel safe and happy.",
                icon: "fas fa-film"
            },
            {
                title: "Memory Box",
                description: "Look at happy photos or mementos",
                details: "Physical or digital memories that bring you joy.",
                icon: "fas fa-box"
            }
        ],
        social: [
            {
                title: "Text a Friend",
                description: "Send a quick check-in text",
                details: "No need for long conversations. Just 'Thinking of you!'",
                icon: "fas fa-comment-alt"
            },
            {
                title: "Virtual Coffee",
                description: "Video call with someone you miss",
                details: "Even 15 minutes can boost your mood significantly.",
                icon: "fas fa-mug-hot"
            },
            {
                title: "Compliment Someone",
                description: "Give a genuine compliment",
                details: "It could be to a stranger, coworker, or family member.",
                icon: "fas fa-star"
            },
            {
                title: "Join Online Community",
                description: "Participate in a positive online group",
                details: "Look for communities based on your interests or hobbies.",
                icon: "fas fa-users"
            }
        ]
    };
    
    // Daily Wellness Tips
    const wellnessTips = [
        {
            title: "Digital Detox",
            description: "Take 30 minutes without screens before bed",
            category: "Sleep",
            icon: "fas fa-mobile-alt"
        },
        {
            title: "Mindful Eating",
            description: "Eat one meal today without distractions",
            category: "Nutrition",
            icon: "fas fa-utensils"
        },
        {
            title: "Nature Connection",
            description: "Spend 15 minutes in a park or garden",
            category: "Outdoor",
            icon: "fas fa-tree"
        },
        {
            title: "Evening Wind-down",
            description: "Create a relaxing bedtime routine",
            category: "Sleep",
            icon: "fas fa-moon"
        },
        {
            title: "Hydration Reminder",
            description: "Drink water before each meal",
            category: "Health",
            icon: "fas fa-tint"
        },
        {
            title: "Posture Check",
            description: "Adjust your sitting posture every hour",
            category: "Physical",
            icon: "fas fa-chair"
        },
        {
            title: "Digital Gratitude",
            description: "Send a thank you message to someone",
            category: "Social",
            icon: "fas fa-envelope"
        },
        {
            title: "Breathing Space",
            description: "Take 3 deep breaths before responding to stress",
            category: "Mindfulness",
            icon: "fas fa-wind"
        }
    ];
    
    // Initialize
    setupEventListeners();
    loadSavedIdeas();
    
    // Setup Event Listeners
    function setupEventListeners() {
        // Modal Triggers
        breathingCard.addEventListener('click', () => openModal(breathingModal));
        groundingCard.addEventListener('click', () => openModal(groundingModal));
        showHotlinesBtn.addEventListener('click', () => openModal(hotlinesModal));
        selfCareBtn.addEventListener('click', () => openModal(selfcareModal));
        
        // Close Modal Buttons
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', function() {
                const modal = this.closest('.exercise-modal, .hotlines-modal, .selfcare-modal');
                closeModal(modal);
            });
        });
        
        // Close modal on background click
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('exercise-modal') || 
                e.target.classList.contains('hotlines-modal') || 
                e.target.classList.contains('selfcare-modal')) {
                closeModal(e.target);
            }
        });
        
        // Breathing Exercise
        startBreathingBtn.addEventListener('click', startBreathingExercise);
        pauseBreathingBtn.addEventListener('click', pauseBreathingExercise);
        resetBreathingBtn.addEventListener('click', resetBreathingExercise);
        
        // Grounding Exercise
        prevGroundingBtn.addEventListener('click', prevGroundingStep);
        nextGroundingBtn.addEventListener('click', nextGroundingStep);
        resetGroundingBtn.addEventListener('click', resetGroundingExercise);
        
        // Self-Care Generator
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentSelfCareCategory = btn.dataset.category;
            });
        });
        
        generateIdeaBtn.addEventListener('click', generateSelfCareIdea);
        saveIdeaBtn.addEventListener('click', saveCurrentIdea);
        
        // More Tips Button
        moreTipsBtn.addEventListener('click', showMoreTips);
        
        // Call Buttons in Hotlines Modal
        document.querySelectorAll('.call-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const number = this.dataset.number;
                window.location.href = `tel:${number}`;
            });
        });
        
        // Text Button
        document.querySelector('.text-btn').addEventListener('click', () => {
            alert('Text HOME to 741741 from your mobile phone');
        });
    }
    
    // Modal Functions
    function openModal(modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal(modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Reset exercises when closing
        if (modal === breathingModal) {
            resetBreathingExercise();
        } else if (modal === groundingModal) {
            resetGroundingExercise();
        }
    }
    
    // Breathing Exercise Functions
    function startBreathingExercise() {
        if (isBreathingActive) return;
        
        isBreathingActive = true;
        startBreathingBtn.disabled = true;
        pauseBreathingBtn.disabled = false;
        startBreathingBtn.innerHTML = '<i class="fas fa-play"></i> Started';
        
        breathingPhase = 'in';
        breathingSeconds = 4;
        updateBreathingDisplay();
        
        breathingInterval = setInterval(breathingCycle, 1000);
    }
    
    function breathingCycle() {
        breathingSeconds--;
        
        if (breathingSeconds <= 0) {
            switch (breathingPhase) {
                case 'in':
                    breathingPhase = 'hold';
                    breathingSeconds = 7;
                    break;
                case 'hold':
                    breathingPhase = 'out';
                    breathingSeconds = 8;
                    break;
                case 'out':
                    breathingPhase = 'in';
                    breathingSeconds = 4;
                    // Complete one cycle
                    playCycleCompleteSound();
            }
        }
        
        updateBreathingDisplay();
    }
    
    function updateBreathingDisplay() {
        countdown.textContent = breathingSeconds;
        
        // Update circle animation
        breathingCircle.className = 'breathing-circle';
        breathingCircle.classList.add(`breathing-${breathingPhase}`);
        
        // Update step indicators
        breathingSteps.forEach(step => step.classList.remove('active'));
        
        if (breathingPhase === 'in') {
            breathingSteps[0].classList.add('active');
            breathingCircle.querySelector('.circle-text').textContent = 'Breathe In';
        } else if (breathingPhase === 'hold') {
            breathingSteps[1].classList.add('active');
            breathingCircle.querySelector('.circle-text').textContent = 'Hold';
        } else {
            breathingSteps[2].classList.add('active');
            breathingCircle.querySelector('.circle-text').textContent = 'Breathe Out';
        }
    }
    
    function pauseBreathingExercise() {
        if (!isBreathingActive) return;
        
        clearInterval(breathingInterval);
        isBreathingActive = false;
        startBreathingBtn.disabled = false;
        pauseBreathingBtn.disabled = true;
        startBreathingBtn.innerHTML = '<i class="fas fa-play"></i> Resume';
    }
    
    function resetBreathingExercise() {
        clearInterval(breathingInterval);
        isBreathingActive = false;
        breathingPhase = 'in';
        breathingSeconds = 4;
        
        startBreathingBtn.disabled = false;
        pauseBreathingBtn.disabled = true;
        startBreathingBtn.innerHTML = '<i class="fas fa-play"></i> Start Exercise';
        
        updateBreathingDisplay();
        breathingCircle.classList.remove('breathing-in', 'breathing-hold', 'breathing-out');
    }
    
    function playCycleCompleteSound() {
        // Create a gentle notification sound
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    }
    
    // Grounding Exercise Functions
    function prevGroundingStep() {
        if (currentGroundingStep > 1) {
            groundingSteps[currentGroundingStep - 1].classList.remove('active');
            currentGroundingStep--;
            groundingSteps[currentGroundingStep - 1].classList.add('active');
            updateGroundingButtons();
        }
    }
    
    function nextGroundingStep() {
        if (currentGroundingStep < 6) { // 5 steps + completion
            if (currentGroundingStep < 5) {
                groundingSteps[currentGroundingStep - 1].classList.remove('active');
                currentGroundingStep++;
                groundingSteps[currentGroundingStep - 1].classList.add('active');
            } else {
                // Show completion screen
                groundingSteps[4].classList.remove('active');
                groundingCompletion.style.display = 'block';
                currentGroundingStep = 6;
            }
            updateGroundingButtons();
        }
    }
    
    function updateGroundingButtons() {
        prevGroundingBtn.disabled = currentGroundingStep === 1;
        
        if (currentGroundingStep === 6) {
            nextGroundingBtn.disabled = true;
            nextGroundingBtn.innerHTML = '<i class="fas fa-check"></i> Complete';
        } else if (currentGroundingStep === 5) {
            nextGroundingBtn.innerHTML = '<i class="fas fa-check"></i> Finish';
        } else {
            nextGroundingBtn.innerHTML = '<i class="fas fa-arrow-right"></i> Next Step';
        }
    }
    
    function resetGroundingExercise() {
        groundingSteps.forEach(step => step.classList.remove('active'));
        groundingCompletion.style.display = 'none';
        
        currentGroundingStep = 1;
        groundingSteps[0].classList.add('active');
        
        // Clear input fields
        document.querySelectorAll('.items-input input').forEach(input => {
            input.value = '';
        });
        
        updateGroundingButtons();
    }
    
    // Self-Care Generator Functions
    function generateSelfCareIdea() {
        const ideas = selfCareIdeas[currentSelfCareCategory];
        const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
        
        ideaTitle.textContent = randomIdea.title;
        ideaDescription.textContent = randomIdea.description;
        ideaDetails.innerHTML = `<p>${randomIdea.details}</p>`;
        
        // Update icon with animation
        ideaIcon.innerHTML = `<i class="${randomIdea.icon}"></i>`;
        ideaIcon.style.transform = 'scale(1.3)';
        setTimeout(() => {
            ideaIcon.style.transform = 'scale(1)';
        }, 300);
        
        // Store current idea for saving
        ideaTitle.dataset.currentIdea = JSON.stringify(randomIdea);
        
        // Animate the generation
        generateIdeaBtn.innerHTML = '<i class="fas fa-check"></i> Generated!';
        setTimeout(() => {
            generateIdeaBtn.innerHTML = '<i class="fas fa-random"></i> Generate New Idea';
        }, 1000);
    }
    
    function saveCurrentIdea() {
        const ideaData = ideaTitle.dataset.currentIdea;
        if (!ideaData) {
            alert('Please generate an idea first!');
            return;
        }
        
        const idea = JSON.parse(ideaData);
        const savedIdeas = getSavedIdeas();
        
        // Check if already saved
        if (!savedIdeas.some(saved => saved.title === idea.title && saved.category === currentSelfCareCategory)) {
            idea.category = currentSelfCareCategory;
            idea.timestamp = new Date().toISOString();
            savedIdeas.push(idea);
            localStorage.setItem('savedSelfCareIdeas', JSON.stringify(savedIdeas));
            loadSavedIdeas();
            
            // Show feedback
            saveIdeaBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
            setTimeout(() => {
                saveIdeaBtn.innerHTML = '<i class="fas fa-bookmark"></i> Save Idea';
            }, 1000);
        } else {
            alert('This idea is already saved!');
        }
    }
    
    function getSavedIdeas() {
        const saved = localStorage.getItem('savedSelfCareIdeas');
        return saved ? JSON.parse(saved) : [];
    }
    
    function loadSavedIdeas() {
        const savedIdeas = getSavedIdeas();
        savedIdeasList.innerHTML = '';
        
        if (savedIdeas.length === 0) {
            savedIdeasList.innerHTML = '<p class="empty-message">No saved ideas yet</p>';
            return;
        }
        
        // Display recent ideas first
        savedIdeas.reverse().forEach((idea, index) => {
            const item = document.createElement('div');
            item.className = 'saved-item';
            item.innerHTML = `
                <div class="saved-text">
                    <h6>${idea.title}</h6>
                    <p>${idea.description}</p>
                    <small>${idea.category.charAt(0).toUpperCase() + idea.category.slice(1)} care</small>
                </div>
                <button class="delete-saved" data-index="${savedIdeas.length - 1 - index}">
                    <i class="fas fa-times"></i>
                </button>
            `;
            savedIdeasList.appendChild(item);
        });
        
        // Add delete functionality
        document.querySelectorAll('.delete-saved').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                deleteSavedIdea(index);
            });
        });
    }
    
    function deleteSavedIdea(index) {
        const savedIdeas = getSavedIdeas();
        savedIdeas.splice(index, 1);
        localStorage.setItem('savedSelfCareIdeas', JSON.stringify(savedIdeas));
        loadSavedIdeas();
    }
    
    // More Tips Function
    function showMoreTips() {
        // Randomly select a tip
        const randomTip = wellnessTips[Math.floor(Math.random() * wellnessTips.length)];
        
        // Create and show notification
        const notification = document.createElement('div');
        notification.className = 'tip-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="${randomTip.icon}"></i>
                <div>
                    <h4>${randomTip.title}</h4>
                    <p>${randomTip.description}</p>
                    <small>${randomTip.category} Wellness</small>
                </div>
                <button class="close-notification">&times;</button>
            </div>
        `;
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .tip-notification {
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: white;
                border-radius: 10px;
                box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
                z-index: 1000;
                animation: slideInUp 0.3s ease;
                max-width: 350px;
            }
            
            @keyframes slideInUp {
                from {
                    transform: translateY(100px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 20px;
                border-left: 4px solid #4CAF50;
            }
            
            .notification-content i {
                font-size: 2rem;
                color: #1e3c72;
            }
            
            .notification-content h4 {
                margin: 0 0 5px 0;
                color: #1e3c72;
                font-size: 1.1rem;
            }
            
            .notification-content p {
                margin: 0 0 5px 0;
                color: #666;
                font-size: 0.9rem;
            }
            
            .notification-content small {
                color: #4CAF50;
                font-weight: 500;
                font-size: 0.8rem;
            }
            
            .close-notification {
                background: none;
                border: none;
                color: #666;
                font-size: 1.5rem;
                cursor: pointer;
                margin-left: auto;
                align-self: flex-start;
            }
            
            .close-notification:hover {
                color: #dc2626;
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(notification);
        
        // Close notification
        notification.querySelector('.close-notification').addEventListener('click', () => {
            notification.remove();
            document.head.removeChild(style);
        });
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
                document.head.removeChild(style);
            }
        }, 10000);
        
        // Update button feedback
        moreTipsBtn.innerHTML = '<i class="fas fa-check"></i> Tip Shared!';
        setTimeout(() => {
            moreTipsBtn.innerHTML = '<i class="fas fa-plus-circle"></i> Get More Tips';
        }, 1500);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Generate initial self-care idea
    generateSelfCareIdea();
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

 // Simple Mobile Modal Fix
document.addEventListener('DOMContentLoaded', function() {
    // Get all modal elements
    const modals = {
        breathing: document.getElementById('breathingModal'),
        grounding: document.getElementById('groundingModal'),
        hotlines: document.getElementById('hotlinesModal'),
        selfcare: document.getElementById('selfcareModal')
    };
    
    // Get all trigger buttons
    const triggers = {
        breathing: document.getElementById('breathingCard'),
        grounding: document.getElementById('groundingCard'),
        hotlines: document.getElementById('showHotlinesBtn'),
        selfcare: document.getElementById('selfCareBtn')
    };
    
    // Add click events to open modals
    Object.keys(triggers).forEach(key => {
        if (triggers[key]) {
            triggers[key].addEventListener('click', function(e) {
                e.preventDefault();
                openModal(modals[key]);
            });
        }
    });
    
    // Close modal buttons
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.exercise-modal, .hotlines-modal, .selfcare-modal');
            closeModal(modal);
        });
    });
    
    // Close modal when clicking outside
    Object.values(modals).forEach(modal => {
        if (modal) {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    closeModal(this);
                }
            });
        }
    });
    
    // Open modal function
    function openModal(modal) {
        if (!modal) return;
        
        modal.style.display = 'flex';
        document.body.classList.add('modal-open');
        document.body.style.overflow = 'hidden';
        
        // For mobile devices
        if (window.innerWidth <= 768) {
            modal.style.alignItems = 'flex-start';
            modal.style.paddingTop = '20px';
            modal.scrollTop = 0;
        }
    }
    
    // Close modal function
    function closeModal(modal) {
        if (!modal) return;
        
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
        document.body.style.overflow = 'auto';
        
        // Reset breathing exercise if closing breathing modal
        if (modal.id === 'breathingModal') {
            resetBreathingExercise();
        }
    }
    
    // Close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.exercise-modal[style*="display: flex"], .hotlines-modal[style*="display: flex"], .selfcare-modal[style*="display: flex"]');
            if (openModal) {
                closeModal(openModal);
            }
        }
    });
});
