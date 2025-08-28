// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    initializeCordInteraction();
    initializeHeartButton();
    initializeDraggableTeddy();
    initializeLetterCard();
    initializeAnimations();
});

// Create floating particles background
function initializeParticles() {
    const particlesContainer = document.getElementById('particles');
    const particles = ['💕', '💖', '✨', '🌸', '🦋', '💫', '🌟', '💐'];
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        particlesContainer.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 10000);
    }
    
    // Create initial particles
    for (let i = 0; i < 6; i++) {
        setTimeout(createParticle, i * 800);
    }
    
    // Continue creating particles
    setInterval(createParticle, 2000);
}

// Pull cord interaction
function initializeCordInteraction() {
    const cord = document.getElementById('cord');
    const surpriseMessage = document.getElementById('surprise-message');
    let isPulled = false;
    
    cord.addEventListener('click', function() {
        if (!isPulled) {
            // Animate cord being pulled
            cord.style.transform = 'translateY(25px) scale(1.1)';
            cord.style.transition = 'transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            // Show surprise message after delay
            setTimeout(() => {
                surpriseMessage.classList.add('show');
                isPulled = true;
                
                // Spawn celebration particles
                for (let i = 0; i < 8; i++) {
                    setTimeout(() => {
                        const x = Math.random() * window.innerWidth;
                        const y = 150 + Math.random() * 100;
                        spawnElement('heart', x, y);
                    }, i * 150);
                }
            }, 400);
            
            // Reset cord position
            setTimeout(() => {
                cord.style.transform = 'translateY(0)';
            }, 800);
        } else {
            // Reset interaction
            surpriseMessage.classList.remove('show');
            isPulled = false;
        }
    });
}

// Heart spawning button
function initializeHeartButton() {
    const heartButton = document.getElementById('heart-button');
    
    heartButton.addEventListener('click', function(e) {
        const rect = heartButton.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Create ripple effect
        const ripple = heartButton.querySelector('.button-ripple');
        ripple.style.width = '0';
        ripple.style.height = '0';
        setTimeout(() => {
            ripple.style.width = '300px';
            ripple.style.height = '300px';
        }, 10);
        
        // Spawn hearts and stars
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                const angle = (i / 12) * Math.PI * 2;
                const distance = 100 + Math.random() * 100;
                const offsetX = Math.cos(angle) * distance;
                const offsetY = Math.sin(angle) * distance;
                
                const elementType = Math.random() > 0.5 ? 'heart' : 'star';
                spawnElement(elementType, centerX + offsetX, centerY + offsetY);
            }, i * 80);
        }
        
        // Reset ripple
        setTimeout(() => {
            ripple.style.width = '0';
            ripple.style.height = '0';
        }, 600);
    });
}

// Create spawned elements
function spawnElement(type, x, y) {
    const container = document.getElementById('spawned-elements');
    const element = document.createElement('div');
    const hearts = ['💕', '💖', '💗', '💝', '💞'];
    const stars = ['✨', '🌟', '💫', '⭐'];
    
    element.className = type === 'heart' ? 'spawned-heart' : 'spawned-star';
    element.textContent = type === 'heart' 
        ? hearts[Math.floor(Math.random() * hearts.length)]
        : stars[Math.floor(Math.random() * stars.length)];
    element.style.left = x + 'px';
    element.style.top = y + 'px';
    
    container.appendChild(element);
    
    // Remove element after animation
    setTimeout(() => {
        if (element.parentNode) {
            element.parentNode.removeChild(element);
        }
    }, 4000);
}

// Draggable teddy bear
function initializeDraggableTeddy() {
    const teddy = document.getElementById('teddy-bear');
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;
    
    // Mouse events
    teddy.addEventListener('mousedown', dragStart);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', dragEnd);
    
    // Touch events
    teddy.addEventListener('touchstart', dragStart, { passive: false });
    document.addEventListener('touchmove', drag, { passive: false });
    document.addEventListener('touchend', dragEnd);
    
    function dragStart(e) {
        e.preventDefault();
        
        if (e.type === "touchstart") {
            initialX = e.touches[0].clientX - xOffset;
            initialY = e.touches[0].clientY - yOffset;
        } else {
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
        }
        
        if (e.target === teddy) {
            isDragging = true;
            teddy.style.cursor = 'grabbing';
            teddy.style.transform = `translate(${xOffset}px, ${yOffset}px) scale(1.1)`;
        }
    }
    
    function drag(e) {
        if (isDragging) {
            e.preventDefault();
            
            if (e.type === "touchmove") {
                currentX = e.touches[0].clientX - initialX;
                currentY = e.touches[0].clientY - initialY;
            } else {
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;
            }
            
            xOffset = currentX;
            yOffset = currentY;
            
            teddy.style.transform = `translate(${currentX}px, ${currentY}px) scale(1.1)`;
            
            // Spawn trail hearts while dragging
            if (Math.random() > 0.8) {
                const rect = teddy.getBoundingClientRect();
                spawnElement('heart', rect.left + rect.width / 2, rect.top + rect.height / 2);
            }
        }
    }
    
    function dragEnd() {
        initialX = currentX;
        initialY = currentY;
        isDragging = false;
        teddy.style.cursor = 'grab';
        teddy.style.transform = `translate(${xOffset}px, ${yOffset}px) scale(1)`;
    }
}

// Letter card flip interaction
function initializeLetterCard() {
    const letterCard = document.getElementById('letter-card');
    let isFlipped = false;
    
    letterCard.addEventListener('click', function() {
        if (!isFlipped) {
            letterCard.classList.add('flipped');
            isFlipped = true;
            
            // Celebration effect when opened
            setTimeout(() => {
                for (let i = 0; i < 10; i++) {
                    setTimeout(() => {
                        const rect = letterCard.getBoundingClientRect();
                        const x = rect.left + rect.width / 2 + (Math.random() - 0.5) * 200;
                        const y = rect.top + rect.height / 2 + (Math.random() - 0.5) * 100;
                        spawnElement(Math.random() > 0.5 ? 'heart' : 'star', x, y);
                    }, i * 100);
                }
            }, 400);
        } else {
            letterCard.classList.remove('flipped');
            isFlipped = false;
        }
    });
}

// Initialize entrance animations
function initializeAnimations() {
    const cards = document.querySelectorAll('.interaction-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 + index * 150);
    });
    
    // Letter card entrance
    const letterCard = document.querySelector('.letter-card');
    letterCard.style.opacity = '0';
    letterCard.style.transform = 'translateY(50px) scale(0.9)';
    
    setTimeout(() => {
        letterCard.style.transition = 'all 1s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        letterCard.style.opacity = '1';
        letterCard.style.transform = 'translateY(0) scale(1)';
    }, 800);
}

// Mobile optimizations
function initializeMobileOptimizations() {
    // Prevent zoom on double tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Add touch feedback
    const touchElements = document.querySelectorAll('.heart-button, .cord, .letter-card');
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = this.style.transform + ' scale(0.98)';
        });
        
        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = this.style.transform.replace(' scale(0.98)', '');
            }, 100);
        });
    });
}

// Initialize mobile optimizations
initializeMobileOptimizations();

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.length === konamiSequence.length && 
        konamiCode.every((code, index) => code === konamiSequence[index])) {
        
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s linear infinite';
        
        // Spawn lots of hearts
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                spawnElement('heart', Math.random() * window.innerWidth, Math.random() * window.innerHeight);
            }, i * 50);
        }
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
        
        konamiCode = [];
    }
});

@keyframes rainbow {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(360deg); }
}