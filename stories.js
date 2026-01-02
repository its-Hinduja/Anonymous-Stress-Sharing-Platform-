document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const storiesGrid = document.getElementById('storiesGrid');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const noResults = document.getElementById('noResults');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sortSelect');
    const tagBtns = document.querySelectorAll('.tag-btn');
    const clearFiltersBtn = document.getElementById('clearFiltersBtn');
    const totalStories = document.getElementById('totalStories');
    const totalSupports = document.getElementById('totalSupports');
    const activeReaders = document.getElementById('activeReaders');
    
    // Comment Modal Elements
    const commentModal = document.getElementById('commentModal');
    const closeCommentModal = document.getElementById('closeCommentModal');
    const commentList = document.getElementById('commentList');
    
    // Share Modal Elements
    const shareModal = document.getElementById('shareModal');
    const closeShareModal = document.getElementById('closeShareModal');
    
    // State
    let currentStories = [];
    let filteredStories = [];
    let currentPage = 1;
    let storiesPerPage = 9;
    let isLoading = false;
    let currentFilter = 'all';
    let currentSort = 'newest';
    let currentSearch = '';
    let currentTag = '';
    
    // Sample Stories Data
    const sampleStories = [
        {
            id: 1,
            text: "Failed my midterms today. Feeling like I'm letting everyone down. My parents keep comparing me to my cousin who's doing so well in med school.",
            category: "academics",
            emoji: "😔",
            mood: "very-sad",
            likes: 42,
            comments: 18,
            supports: 56,
            time: "2 hours ago",
            anonId: "Anonymous #A23",
            topic: "Exam Pressure"
        },
        {
            id: 2,
            text: "Just got rejected from my dream internship. Spent months preparing. Not sure what to do next with my career.",
            category: "career",
            emoji: "😢",
            mood: "sad",
            likes: 31,
            comments: 12,
            supports: 45,
            time: "5 hours ago",
            anonId: "Anonymous #B47",
            topic: "Job Rejection"
        },
        {
            id: 3,
            text: "Had a big fight with my best friend. We haven't spoken in a week and it's killing me. Don't know how to fix things.",
            category: "friendship",
            emoji: "😰",
            mood: "anxious",
            likes: 28,
            comments: 15,
            supports: 39,
            time: "1 day ago",
            anonId: "Anonymous #C89",
            topic: "Friendship Issues"
        },
        {
            id: 4,
            text: "Parents fighting again. Can't focus on studies with all the shouting. Wish I had somewhere quiet to go.",
            category: "family",
            emoji: "😓",
            mood: "stressed",
            likes: 56,
            comments: 23,
            supports: 72,
            time: "1 day ago",
            anonId: "Anonymous #D12",
            topic: "Family Conflict"
        },
        {
            id: 5,
            text: "Just need to vent. Everything feels overwhelming right now. Studies, part-time job, family expectations... I'm tired.",
            category: "venting",
            emoji: "😤",
            mood: "frustrated",
            likes: 67,
            comments: 29,
            supports: 88,
            time: "2 days ago",
            anonId: "Anonymous #E34",
            topic: "General Stress"
        },
        {
            id: 6,
            text: "Found out my girlfriend has been cheating on me. Three years together. Don't know how to trust anyone again.",
            category: "relationships",
            emoji: "💔",
            mood: "very-sad",
            likes: 89,
            comments: 42,
            supports: 104,
            time: "3 days ago",
            anonId: "Anonymous #F56",
            topic: "Heartbreak"
        },
        {
            id: 7,
            text: "Finally got accepted into a good college after two rejections. There's hope even when things seem dark.",
            category: "academics",
            emoji: "✨",
            mood: "hopeful",
            likes: 124,
            comments: 31,
            supports: 156,
            time: "4 days ago",
            anonId: "Anonymous #G78",
            topic: "Success Story"
        },
        {
            id: 8,
            text: "Lost my job due to company downsizing. Have bills to pay and no idea where to start looking for work.",
            category: "career",
            emoji: "😰",
            mood: "anxious",
            likes: 45,
            comments: 21,
            supports: 67,
            time: "5 days ago",
            anonId: "Anonymous #H90",
            topic: "Job Loss"
        },
        {
            id: 9,
            text: "Been feeling lonely lately. All my friends are busy with their lives. Sometimes it feels like nobody really understands.",
            category: "friendship",
            emoji: "😔",
            mood: "sad",
            likes: 78,
            comments: 34,
            supports: 92,
            time: "1 week ago",
            anonId: "Anonymous #I01",
            topic: "Loneliness"
        }
    ];
    
    // Sample Comments
    const sampleComments = [
        {
            id: 1,
            text: "I've been there. It gets better, I promise.",
            time: "1 hour ago",
            anonId: "Supporter #X12"
        },
        {
            id: 2,
            text: "You're not alone in feeling this way. Thank you for sharing.",
            time: "2 hours ago",
            anonId: "Supporter #Y34"
        },
        {
            id: 3,
            text: "Take it one day at a time. Small steps matter.",
            time: "3 hours ago",
            anonId: "Supporter #Z56"
        },
        {
            id: 4,
            text: "I went through something similar. Feel free to reach out if you need to talk.",
            time: "5 hours ago",
            anonId: "Supporter #A78"
        }
    ];
    
    // Initialize
    initializeStories();
    setupEventListeners();
    updateStats();
    
    // Initialize stories
    function initializeStories() {
        currentStories = [...sampleStories];
        filteredStories = [...sampleStories];
        renderStories();
    }
    
    // Setup event listeners
    function setupEventListeners() {
        // Filter buttons
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.dataset.filter;
                applyFilters();
            });
        });
        
        // Sort select
        sortSelect.addEventListener('change', () => {
            currentSort = sortSelect.value;
            applyFilters();
        });
        
        // Search
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
        
        // Tag buttons
        tagBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                searchInput.value = btn.dataset.tag;
                performSearch();
            });
        });
        
        // Clear filters
        clearFiltersBtn.addEventListener('click', clearFilters);
        
        // Load more
        loadMoreBtn.addEventListener('click', loadMoreStories);
        
        // Comment modal
        closeCommentModal.addEventListener('click', () => {
            commentModal.style.display = 'none';
        });
        
        // Share modal
        closeShareModal.addEventListener('click', () => {
            shareModal.style.display = 'none';
        });
        
        // Close modals on background click
        window.addEventListener('click', (e) => {
            if (e.target === commentModal) commentModal.style.display = 'none';
            if (e.target === shareModal) shareModal.style.display = 'none';
        });
        
        // Submit comment
        document.querySelector('.submit-comment-btn').addEventListener('click', submitComment);
    }
    
    // Render stories
    function renderStories() {
        storiesGrid.innerHTML = '';
        
        if (filteredStories.length === 0) {
            noResults.style.display = 'block';
            loadMoreBtn.style.display = 'none';
            return;
        }
        
        noResults.style.display = 'none';
        
        const startIndex = 0;
        const endIndex = currentPage * storiesPerPage;
        const storiesToShow = filteredStories.slice(startIndex, endIndex);
        
        storiesToShow.forEach(story => {
            const storyCard = createStoryCard(story);
            storiesGrid.appendChild(storyCard);
        });
        
        // Show/hide load more button
        if (endIndex >= filteredStories.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'flex';
        }
    }
    
    // Create story card
    function createStoryCard(story) {
        const card = document.createElement('div');
        card.className = 'story-card';
        card.dataset.id = story.id;
        card.dataset.category = story.category;
        
        // Get category display name
        const categoryNames = {
            'academics': 'Academic Stress',
            'career': 'Career & Future',
            'relationships': 'Relationships',
            'family': 'Family Issues',
            'friendship': 'Friendship',
            'venting': 'Just Venting',
            'other': 'General'
        };
        
        card.innerHTML = `
            <div class="story-header">
                <div class="story-meta">
                    <span class="story-category">${categoryNames[story.category] || 'General'}</span>
                    <span class="story-time">${story.time}</span>
                </div>
                <div class="story-actions">
                    <button class="action-btn share-story-btn" title="Share this story">
                        <i class="fas fa-share"></i>
                    </button>
                </div>
            </div>
            <div class="story-body">
                <div class="story-emoji">${story.emoji}</div>
                <p class="story-text">${story.text}</p>
            </div>
            <div class="story-footer">
                <div class="story-reactions">
                    <button class="reaction-btn like-btn" data-likes="${story.likes}">
                        <i class="fas fa-heart"></i>
                        <span>${story.likes}</span>
                    </button>
                    <button class="reaction-btn comment-btn" data-comments="${story.comments}">
                        <i class="fas fa-comment"></i>
                        <span>${story.comments}</span>
                    </button>
                    <button class="reaction-btn support-btn" data-supports="${story.supports}">
                        <i class="fas fa-hands-helping"></i>
                        <span>${story.supports}</span>
                    </button>
                </div>
                <div class="story-author">
                    <span class="anon-id">${story.anonId}</span>
                    <span class="story-topic">${story.topic}</span>
                </div>
            </div>
        `;
        
        // Add event listeners to buttons
        const likeBtn = card.querySelector('.like-btn');
        const commentBtn = card.querySelector('.comment-btn');
        const supportBtn = card.querySelector('.support-btn');
        const shareBtn = card.querySelector('.share-story-btn');
        
        likeBtn.addEventListener('click', () => handleReaction(likeBtn, 'like', story.id));
        commentBtn.addEventListener('click', () => openComments(story.id));
        supportBtn.addEventListener('click', () => handleReaction(supportBtn, 'support', story.id));
        shareBtn.addEventListener('click', () => openShareModal(story));
        
        return card;
    }
    
    // Handle reactions
    function handleReaction(button, type, storyId) {
        const countSpan = button.querySelector('span');
        let count = parseInt(countSpan.textContent);
        
        if (button.classList.contains('active')) {
            button.classList.remove('active');
            count--;
        } else {
            button.classList.add('active');
            count++;
            
            // Show feedback
            const icon = button.querySelector('i');
            icon.style.transform = 'scale(1.3)';
            setTimeout(() => {
                icon.style.transform = 'scale(1)';
            }, 300);
        }
        
        countSpan.textContent = count;
        
        // Update story data
        const story = currentStories.find(s => s.id === storyId);
        if (story) {
            if (type === 'like') story.likes = count;
            else if (type === 'support') story.supports = count;
        }
        
        updateStats();
    }
    
    // Open comments modal
    function openComments(storyId) {
        commentList.innerHTML = '';
        
        // Add sample comments
        sampleComments.forEach(comment => {
            const commentElement = document.createElement('div');
            commentElement.className = 'comment-item';
            commentElement.innerHTML = `
                <div class="comment-content">
                    <p>${comment.text}</p>
                </div>
                <div class="comment-meta">
                    <span class="comment-author">${comment.anonId}</span>
                    <span class="comment-time">${comment.time}</span>
                </div>
            `;
            commentList.appendChild(commentElement);
        });
        
        commentModal.style.display = 'flex';
    }
    
    // Submit comment
    function submitComment() {
        const textarea = document.querySelector('.comment-input textarea');
        const comment = textarea.value.trim();
        
        if (comment.length < 3) {
            alert('Please write a comment (at least 3 characters)');
            return;
        }
        
        if (comment.length > 300) {
            alert('Comment is too long (max 300 characters)');
            return;
        }
        
        // Add new comment
        const newComment = {
            id: Date.now(),
            text: comment,
            time: 'Just now',
            anonId: 'You'
        };
        
        const commentElement = document.createElement('div');
        commentElement.className = 'comment-item';
        commentElement.innerHTML = `
            <div class="comment-content">
                <p>${comment}</p>
            </div>
            <div class="comment-meta">
                <span class="comment-author">You</span>
                <span class="comment-time">Just now</span>
            </div>
        `;
        
        commentList.insertBefore(commentElement, commentList.firstChild);
        
        // Clear textarea
        textarea.value = '';
        
        // Show success message
        const submitBtn = document.querySelector('.submit-comment-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Comment Posted!';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = 'linear-gradient(135deg, #1e3c72, #2a5298)';
        }, 2000);
    }
    
    // Open share modal
    function openShareModal(story) {
        shareModal.style.display = 'flex';
        
        // Setup share buttons
        const copyLinkBtn = document.querySelector('.share-option-btn:nth-child(1)');
        const copyQuoteBtn = document.querySelector('.share-option-btn:nth-child(2)');
        const emailBtn = document.querySelector('.share-option-btn:nth-child(3)');
        
        copyLinkBtn.onclick = () => copyToClipboard(window.location.href, 'Link copied to clipboard!');
        copyQuoteBtn.onclick = () => copyToClipboard(`"${story.text.substring(0, 100)}..." - Anonymous Story`, 'Quote copied to clipboard!');
        emailBtn.onclick = () => {
            const subject = 'An anonymous story that might help';
            const body = `I found this anonymous story that resonated with me:\n\n"${story.text}"\n\nShared via Anonymous Stress Sharing Platform`;
            window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        };
    }
    
    // Copy to clipboard
    function copyToClipboard(text, message) {
        navigator.clipboard.writeText(text).then(() => {
            alert(message);
        });
    }
    
    // Apply filters and sorting
    function applyFilters() {
        filteredStories = [...currentStories];
        
        // Apply filter
        if (currentFilter !== 'all') {
            filteredStories = filteredStories.filter(story => story.category === currentFilter);
        }
        
        // Apply search
        if (currentSearch) {
            filteredStories = filteredStories.filter(story => 
                story.text.toLowerCase().includes(currentSearch.toLowerCase()) ||
                story.topic.toLowerCase().includes(currentSearch.toLowerCase())
            );
        }
        
        // Apply tag filter
        if (currentTag) {
            filteredStories = filteredStories.filter(story => 
                story.text.toLowerCase().includes(currentTag.toLowerCase()) ||
                story.topic.toLowerCase().includes(currentTag.toLowerCase())
            );
        }
        
        // Apply sorting
        filteredStories.sort((a, b) => {
            switch (currentSort) {
                case 'newest':
                    return b.id - a.id; // Assuming higher ID = newer
                case 'oldest':
                    return a.id - b.id;
                case 'most-liked':
                    return b.likes - a.likes;
                case 'most-comments':
                    return b.comments - a.comments;
                default:
                    return 0;
            }
        });
        
        currentPage = 1;
        renderStories();
    }
    
    // Perform search
    function performSearch() {
        currentSearch = searchInput.value.trim();
        currentTag = '';
        applyFilters();
    }
    
    // Clear filters
    function clearFilters() {
        filterBtns.forEach(btn => {
            if (btn.dataset.filter === 'all') {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        currentFilter = 'all';
        currentSearch = '';
        currentTag = '';
        searchInput.value = '';
        sortSelect.value = 'newest';
        currentSort = 'newest';
        
        applyFilters();
    }
    
    // Load more stories
    function loadMoreStories() {
        if (isLoading) return;
        
        isLoading = true;
        loadingSpinner.style.display = 'block';
        loadMoreBtn.disabled = true;
        
        // Simulate API delay
        setTimeout(() => {
            currentPage++;
            renderStories();
            
            isLoading = false;
            loadingSpinner.style.display = 'none';
            loadMoreBtn.disabled = false;
        }, 1000);
    }
    
    // Update statistics
    function updateStats() {
        // Calculate totals from current stories
        const totalLikes = currentStories.reduce((sum, story) => sum + story.likes, 0);
        const totalStorySupports = currentStories.reduce((sum, story) => sum + story.supports, 0);
        
        // Update counters with animation
        animateCounter(totalStories, currentStories.length);
        animateCounter(totalSupports, totalLikes + totalStorySupports);
        
        // Random active readers between 30-50
        const randomReaders = Math.floor(Math.random() * 21) + 30;
        animateCounter(activeReaders, randomReaders);
    }
    
    // Animate counter
    function animateCounter(element, target) {
        const current = parseInt(element.textContent);
        if (current === target) return;
        
        const increment = target > current ? 1 : -1;
        let currentValue = current;
        
        const timer = setInterval(() => {
            currentValue += increment;
            element.textContent = currentValue;
            
            if (currentValue === target) {
                clearInterval(timer);
            }
        }, 20);
    }
    
    // Add CSS for comment items
    const style = document.createElement('style');
    style.textContent = `
        .comment-item {
            padding: 15px;
            margin-bottom: 15px;
            background: #f8fafc;
            border-radius: 8px;
            border-left: 3px solid #1e3c72;
        }
        
        .comment-content p {
            margin: 0 0 10px 0;
            color: #333;
            line-height: 1.5;
        }
        
        .comment-meta {
            display: flex;
            justify-content: space-between;
            font-size: 0.85rem;
        }
        
        .comment-author {
            font-weight: 600;
            color: #1e3c72;
        }
        
        .comment-time {
            color: #666;
        }
    `;
    document.head.appendChild(style);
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
