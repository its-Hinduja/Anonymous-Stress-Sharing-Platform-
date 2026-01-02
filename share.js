document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const storyTextarea = document.getElementById('storyText');
    const charCount = document.getElementById('charCount');
    const previewText = document.getElementById('previewText');
    const previewCategory = document.getElementById('previewCategory');
    const categoryOptions = document.querySelectorAll('.category-option input');
    const moodOptions = document.querySelectorAll('.mood-option');
    const selectedMood = document.getElementById('selectedMood');
    const shareForm = document.getElementById('shareForm');
    const previewReactions = document.querySelectorAll('.preview-reactions span');
    
    // Update character count and preview
    storyTextarea.addEventListener('input', function() {
        const length = this.value.length;
        charCount.textContent = length;
        
        // Update preview
        if (this.value.trim()) {
            previewText.textContent = this.value.length > 150 
                ? this.value.substring(0, 150) + '...' 
                : this.value;
        } else {
            previewText.textContent = 'Your story will appear here as you type...';
        }
        
        // Update character counter color
        if (length > 1800) {
            charCount.style.color = '#e53e3e';
        } else if (length > 1500) {
            charCount.style.color = '#ed8936';
        } else {
            charCount.style.color = '#1e3c72';
        }
    });
    
    // Update category preview
    categoryOptions.forEach(option => {
        option.addEventListener('change', function() {
            if (this.checked) {
                const label = this.nextElementSibling;
                const categoryName = label.querySelector('span').textContent;
                previewCategory.textContent = categoryName;
            }
        });
    });
    
    // Mood selection
    moodOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all
            moodOptions.forEach(m => m.classList.remove('active'));
            
            // Add active class to clicked
            this.classList.add('active');
            
            // Update hidden input
            selectedMood.value = this.getAttribute('data-mood');
            
            // Update mood icon color in preview
            updateMoodPreview(this.getAttribute('data-mood'));
        });
    });
    
    // Update mood in preview
    function updateMoodPreview(mood) {
        const moodIcons = {
            'very-sad': '😢',
            'sad': '😔',
            'neutral': '😐',
            'okay': '🙂',
            'hopeful': '😊'
        };
        
        // You could add mood to preview if you want
        // For now, just update the preview text styling
        previewText.style.borderLeft = `4px solid ${getMoodColor(mood)}`;
    }
    
    // Get mood color
    function getMoodColor(mood) {
        const colors = {
            'very-sad': '#dc2626',
            'sad': '#f59e0b',
            'neutral': '#6b7280',
            'okay': '#10b981',
            'hopeful': '#3b82f6'
        };
        return colors[mood] || '#6b7280';
    }
    
    // Form submission
    shareForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const story = storyTextarea.value.trim();
        const category = document.querySelector('input[name="category"]:checked').value;
        const mood = selectedMood.value;
        const agreed = document.getElementById('privacyAgree').checked;
        
        // Validation
        if (story.length < 10) {
            alert('Please write at least 10 characters for your story.');
            storyTextarea.focus();
            return;
        }
        
        if (story.length > 2000) {
            alert('Story is too long. Maximum 2000 characters.');
            storyTextarea.focus();
            return;
        }
        
        if (!agreed) {
            alert('Please agree to the privacy terms before sharing.');
            document.getElementById('privacyAgree').focus();
            return;
        }
        
        // Get category name
        const categoryLabel = document.querySelector(`input[name="category"]:checked + label span`).textContent;
        const moodLabel = document.querySelector(`.mood-option[data-mood="${mood}"] span`).textContent;
        
        // In a real app, you would send this to a server
        // For now, show success message
        showSuccessMessage(story, categoryLabel, moodLabel);
        
        // DON'T reset the form here - let the success modal handle it
        // We'll create a function to reset the form when modal is closed
        const resetFormAfterSubmit = function() {
            // Reset form
            shareForm.reset();
            
            // Reset preview
            previewText.textContent = 'Your story will appear here as you type...';
            previewCategory.textContent = 'General';
            charCount.textContent = '0';
            charCount.style.color = '#1e3c72';
            
            // Reset mood
            moodOptions.forEach(m => m.classList.remove('active'));
            document.querySelector('.mood-option[data-mood="neutral"]').classList.add('active');
            selectedMood.value = 'neutral';
            previewText.style.borderLeft = 'none';
            
            // Reset category
            document.getElementById('other').checked = true;
        };
        
        // Store reset function in modal data attribute
        const modalData = {
            resetForm: resetFormAfterSubmit
        };
        
        // We'll pass this to the modal
        window.modalData = modalData;
    });
    
    // Show success message
    function showSuccessMessage(story, category, mood) {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'success-modal';
        modal.setAttribute('data-modal', 'true');
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>Thank You for Sharing!</h3>
                <p>Your story has been shared anonymously. You've taken a brave step towards emotional well-being.</p>
                <div class="modal-details">
                    <p><strong>Category:</strong> ${category}</p>
                    <p><strong>Mood:</strong> ${mood}</p>
                    <p><strong>Length:</strong> ${story.length} characters</p>
                </div>
                <p class="modal-note">
                    <i class="fas fa-heart"></i> Your story may help others who are going through similar experiences.
                </p>
                <div class="modal-actions">
                    <button class="modal-btn primary" id="viewStories">
                        <i class="fas fa-newspaper"></i> View Other Stories
                    </button>
                    <button class="modal-btn secondary" id="closeModal">
                        <i class="fas fa-times"></i> Close
                    </button>
                </div>
            </div>
        `;
        
        // Add to page
        document.body.appendChild(modal);
        
        // Add styles
        const style = document.createElement('style');
        style.setAttribute('data-modal-style', 'true');
        style.textContent = `
            .success-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                animation: fadeIn 0.3s ease;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            .modal-content {
                background: white;
                padding: 40px;
                border-radius: 15px;
                max-width: 500px;
                width: 90%;
                text-align: center;
                animation: slideUp 0.3s ease;
            }
            
            @keyframes slideUp {
                from { transform: translateY(20px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            
            .modal-icon {
                font-size: 4rem;
                color: #4CAF50;
                margin-bottom: 20px;
            }
            
            .modal-content h3 {
                color: #1e3c72;
                margin-bottom: 15px;
                font-size: 1.8rem;
            }
            
            .modal-content p {
                color: #666;
                margin-bottom: 15px;
                line-height: 1.6;
            }
            
            .modal-details {
                background: #f8fafc;
                padding: 20px;
                border-radius: 10px;
                margin: 20px 0;
                text-align: left;
            }
            
            .modal-details p {
                margin: 8px 0;
                color: #333;
            }
            
            .modal-note {
                font-style: italic;
                color: #1e3c72;
                margin: 20px 0;
            }
            
            .modal-note i {
                color: #dc2626;
                margin-right: 8px;
            }
            
            .modal-actions {
                display: flex;
                gap: 15px;
                margin-top: 25px;
            }
            
            .modal-btn {
                flex: 1;
                padding: 15px;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
            }
            
            .modal-btn.primary {
                background: linear-gradient(135deg, #1e3c72, #2a5298);
                color: white;
            }
            
            .modal-btn.secondary {
                background: #f8fafc;
                color: #666;
                border: 2px solid #e1e8f0;
            }
            
            .modal-btn:hover {
                transform: translateY(-2px);
            }
        `;
        
        document.head.appendChild(style);
        
        // Add event listeners
        document.getElementById('viewStories').addEventListener('click', function() {
            // Reset form before navigating
            if (window.modalData && window.modalData.resetForm) {
                window.modalData.resetForm();
            }
            // Remove modal
            document.body.removeChild(modal);
            if (document.querySelector('style[data-modal-style]')) {
                document.head.removeChild(document.querySelector('style[data-modal-style]'));
            }
            // Navigate to stories page
            window.location.href = 'stories.html';
        });
        
        document.getElementById('closeModal').addEventListener('click', function() {
            // Reset form when closing modal
            if (window.modalData && window.modalData.resetForm) {
                window.modalData.resetForm();
            }
            // Clear modal data
            window.modalData = null;
            // Remove modal
            document.body.removeChild(modal);
            if (document.querySelector('style[data-modal-style]')) {
                document.head.removeChild(document.querySelector('style[data-modal-style]'));
            }
        });
        
        // Close on background click
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                // Reset form when closing modal
                if (window.modalData && window.modalData.resetForm) {
                    window.modalData.resetForm();
                }
                // Clear modal data
                window.modalData = null;
                // Remove modal
                document.body.removeChild(modal);
                if (document.querySelector('style[data-modal-style]')) {
                    document.head.removeChild(document.querySelector('style[data-modal-style]'));
                }
            }
        });
        
        // Also handle escape key
        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape' && document.querySelector('.success-modal')) {
                // Reset form when closing modal
                if (window.modalData && window.modalData.resetForm) {
                    window.modalData.resetForm();
                }
                // Clear modal data
                window.modalData = null;
                // Remove modal
                const modal = document.querySelector('.success-modal');
                if (modal) {
                    document.body.removeChild(modal);
                }
                if (document.querySelector('style[data-modal-style]')) {
                    document.head.removeChild(document.querySelector('style[data-modal-style]'));
                }
                // Remove this event listener
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }
    
    // Reset button
    document.querySelector('.reset-btn').addEventListener('click', function(e) {
        e.preventDefault();
        
        if (confirm('Are you sure you want to clear the form?')) {
            // Reset form
            shareForm.reset();
            
            // Reset preview
            previewText.textContent = 'Your story will appear here as you type...';
            previewCategory.textContent = 'General';
            charCount.textContent = '0';
            charCount.style.color = '#1e3c72';
            
            // Reset mood
            moodOptions.forEach(m => m.classList.remove('active'));
            document.querySelector('.mood-option[data-mood="neutral"]').classList.add('active');
            selectedMood.value = 'neutral';
            previewText.style.borderLeft = 'none';
            
            // Reset category
            document.getElementById('other').checked = true;
        }
    });
    
    // Initialize
    updateMoodPreview('neutral');
});

/* =============================== */
/* MOBILE NAV TOGGLE FIX */
/* =============================== */

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");
    const menuIcon = document.getElementById("menuIcon");

    if (menuToggle && navLinks && menuIcon) {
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
    }
});