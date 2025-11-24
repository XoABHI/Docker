/* ============================================
   DOCKER TUTORIAL WEBSITE - JAVASCRIPT
   Pure vanilla JavaScript with no frameworks
   ============================================ */

// ============================================
// MOBILE HAMBURGER MENU FUNCTIONALITY
// ============================================

/**
 * Initialize hamburger menu event listeners
 * This enables the mobile navigation menu to open/close
 */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu when hamburger is clicked
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ============================================
// SMOOTH SCROLL FUNCTIONALITY
// ============================================

/**
 * Scroll to a specific section by ID
 * Used for navigation links and CTA buttons
 * @param {string} sectionId - The ID of the section to scroll to
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// COPY TO CLIPBOARD FUNCTIONALITY
// ============================================

/**
 * Copy text to clipboard and show confirmation
 * @param {string} text - The text to copy
 */
function copyToClipboard(text) {
    // Use modern Clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
            showCopyNotification();
        }).catch(function () {
            // Fallback for older browsers
            fallbackCopyToClipboard(text);
        });
    } else {
        // Fallback method for older browsers
        fallbackCopyToClipboard(text);
    }
}

/**
 * Fallback method for copying to clipboard in older browsers
 * @param {string} text - The text to copy
 */
function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
        document.execCommand('copy');
        showCopyNotification();
    } catch (err) {
        console.error('Failed to copy:', err);
    }
    document.body.removeChild(textArea);
}

/**
 * Show a temporary notification indicating text was copied
 * Displays a green "Copied!" message that auto-disappears
 */
function showCopyNotification() {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = '✓ Copied to clipboard!';
    notification.style.zIndex = '2000';

    // Add to page
    document.body.appendChild(notification);

    // Remove after animation completes (2 seconds)
    setTimeout(function () {
        notification.remove();
    }, 2000);
}

// ============================================
// QUIZ FUNCTIONALITY
// ============================================

/**
 * Check all quiz answers and display results
 * Validates each answer against correct options and shows score
 */
function checkQuizAnswers() {
    const quizForm = document.getElementById('quiz-form');
    const resultsDiv = document.getElementById('quiz-results');
    const resultsDetails = document.getElementById('results-details');
    const scoreDisplay = document.getElementById('score-display');

    // Define correct answers
    // Format: { questionName: correctValue }
    const correctAnswers = {
        q1: 'correct',
        q2: 'correct',
        q3: 'correct',
        q4: 'correct',
        q5: 'correct'
    };

    let score = 0;
    let totalQuestions = Object.keys(correctAnswers).length;

    // Clear previous results
    resultsDetails.innerHTML = '';

    // Check each question
    for (let questionName in correctAnswers) {
        const selectedOption = document.querySelector(`input[name="${questionName}"]:checked`);

        if (!selectedOption) {
            // No answer selected
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item incorrect';
            resultItem.innerHTML = `
                <strong>${questionName.toUpperCase()}:</strong> Not answered
            `;
            resultsDetails.appendChild(resultItem);
        } else {
            // Check if answer is correct
            const isCorrect = selectedOption.value === correctAnswers[questionName];
            const resultItem = document.createElement('div');
            resultItem.className = isCorrect ? 'result-item correct' : 'result-item incorrect';

            const statusIcon = isCorrect ? '✓' : '✗';
            const statusText = isCorrect ? 'Correct' : 'Incorrect';

            resultItem.innerHTML = `
                <strong>${statusIcon} Question ${questionName.substring(1)}: ${statusText}</strong>
            `;

            resultsDetails.appendChild(resultItem);

            if (isCorrect) {
                score++;
            }
        }
    }

    // Display score
    scoreDisplay.textContent = `${score}/${totalQuestions}`;

    // Add message based on score
    let message = '';
    if (score === totalQuestions) {
        message = '🎉 Perfect score! You really understand Docker!';
    } else if (score >= totalQuestions - 1) {
        message = '🎯 Great job! Just review one more concept.';
    } else if (score >= totalQuestions / 2) {
        message = '📚 Good progress! Keep learning.';
    } else {
        message = '💪 Keep practicing! Review the tutorial sections.';
    }

    const messageElement = document.createElement('p');
    messageElement.style.textAlign = 'center';
    messageElement.style.fontSize = '18px';
    messageElement.style.color = '#2496ed';
    messageElement.style.marginTop = '20px';
    messageElement.textContent = message;
    resultsDetails.appendChild(messageElement);

    // Show results section
    resultsDiv.classList.remove('hidden');

    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Reset the quiz form and hide results
 * Allows users to retake the quiz
 */
function resetQuiz() {
    const quizForm = document.getElementById('quiz-form');
    const resultsDiv = document.getElementById('quiz-results');

    // Reset all radio buttons
    const radioButtons = quizForm.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.checked = false;
    });

    // Hide results
    resultsDiv.classList.add('hidden');

    // Scroll to top of quiz
    quizForm.scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// FAQ ACCORDION FUNCTIONALITY
// ============================================

/**
 * Toggle FAQ accordion items
 * Opens/closes the answer for a FAQ question
 * @param {HTMLElement} button - The FAQ question button that was clicked
 */
function toggleFAQ(button) {
    // Toggle active state on button
    button.classList.toggle('active');

    // Get the answer element (next sibling)
    const answer = button.nextElementSibling;

    // Toggle visibility of answer
    if (answer) {
        answer.classList.toggle('show');
    }
}

// Close other FAQ items when opening a new one (optional - creates accordion behavior)
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    // Uncomment this block if you want only one FAQ item open at a time
    /*
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            // Close other items
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question && otherQuestion.classList.contains('active')) {
                    otherQuestion.classList.remove('active');
                    otherQuestion.nextElementSibling.classList.remove('show');
                }
            });
        });
    });
    */
}

// ============================================
// SMOOTH SCROLLING FOR NAV LINKS
// ============================================

/**
 * Initialize smooth scrolling for all navigation links
 * Provides smooth animation when clicking nav items
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            scrollToSection(targetId.substring(1)); // Remove # from href
        });
    });

    // Also initialize the "Start Learning" button
    const startBtn = document.querySelector('.hero .btn-primary');
    if (startBtn) {
        startBtn.addEventListener('click', function () {
            scrollToSection('basics');
        });
    }
}

// ============================================
// BACK TO TOP BUTTON
// ============================================

/**
 * Initialize back-to-top button functionality
 * Shows/hides button based on scroll position
 */
function initBackToTop() {
    window.addEventListener('scroll', function () {
        // You can add logic here to show/hide a dynamic back-to-top button
        // For now, the static one in the footer works fine
    });
}

// ============================================
// SCROLL ANIMATIONS (Optional)
// ============================================

/**
 * Add fade-in animation to elements when they come into view
 * Creates a more dynamic user experience
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all section elements
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize all JavaScript functionality when DOM is loaded
 * This runs all setup functions in the correct order
 */
document.addEventListener('DOMContentLoaded', function () {
    console.log('🐳 Docker Tutorial Website loaded successfully!');

    // Initialize all features
    initMobileMenu();           // Enable hamburger menu
    initSmoothScroll();         // Enable smooth scrolling
    initFAQ();                  // Initialize FAQ accordion
    initBackToTop();            // Enable back-to-top button
    initScrollAnimations();     // Optional: scroll animations

    console.log('✓ All features initialized');
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function to limit function calls
 * Useful for scroll and resize events
 * @param {Function} func - Function to debounce
 * @param {number} wait - Milliseconds to wait
 * @returns {Function} - Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Add event listener that only fires once
 * Useful for one-time initialization events
 * @param {HTMLElement} element - Element to attach listener to
 * @param {string} event - Event type (e.g., 'click')
 * @param {Function} handler - Event handler function
 */
function onceEventListener(element, event, handler) {
    const wrapper = function () {
        handler.call(this);
        element.removeEventListener(event, wrapper);
    };
    element.addEventListener(event, wrapper);
}

// ============================================
// KEYBOARD ACCESSIBILITY ENHANCEMENTS
// ============================================

/**
 * Enable keyboard navigation for better accessibility
 * Users can navigate using Tab and Enter/Space keys
 */
function initKeyboardAccessibility() {
    // FAQ accordion keyboard support
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(button => {
        button.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFAQ(this);
            }
        });
    });

    // Quiz radio buttons keyboard support (handled by browser by default)
    // Add custom styling for focus states
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('focus', function () {
            this.parentElement.style.outline = '2px solid #2496ed';
            this.parentElement.style.outlineOffset = '2px';
        });
        radio.addEventListener('blur', function () {
            this.parentElement.style.outline = 'none';
        });
    });
}

// Initialize keyboard accessibility when DOM loads
document.addEventListener('DOMContentLoaded', function () {
    initKeyboardAccessibility();
});

// ============================================
// ANALYTICS & LOGGING (Optional)
// ============================================

/**
 * Log user interactions for analytics
 * Can be replaced with actual analytics later
 * @param {string} action - The action performed
 * @param {string} label - Additional label/context
 */
function trackEvent(action, label) {
    console.log(`📊 Event: ${action} - ${label}`);
    // Replace with actual analytics service (Google Analytics, Mixpanel, etc.)
}

// Track when users copy commands
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('copy-btn')) {
        const command = e.target.previousElementSibling.textContent;
        trackEvent('copy_command', command);
    }
});

// Track quiz submissions
function trackQuizSubmission(score, total) {
    trackEvent('quiz_completed', `Score: ${score}/${total}`);
}

// ============================================
// END OF JAVASCRIPT
// ============================================
