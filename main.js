import './style.css'

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    initializeCordInteraction();
    initializeHeartButton();
    initializeColorChanger();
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

// Color changer interaction
function initializeColorChanger() {
    const colorButton = document.getElementById('color-button');
    const colors = [
        { primary: '#ff6b9d', secondary: '#c44569', bg: 'linear-gradient(-45deg, #ff9a9e, #fecfef, #fecfef, #ffeaa7)' },
        { primary: '#74b9ff', secondary: '#0984e3', bg: 'linear-gradient(-45deg, #a8edea, #fed6e3, #d299c2, #fef9d7)' },
        { primary: '#fd79a8', secondary: '#e84393', bg: 'linear-gradient(-45deg, #ffecd2, #fcb69f, #ff9a9e, #fecfef)' },
        { primary: '#00b894', secondary: '#00a085', bg: 'linear-gradient(-45deg, #a8edea, #fed6e3, #ffeaa7, #d1f2a5)' },
        { primary: '#fdcb6e', secondary: '#e17055', bg: 'linear-gradient(-45deg, #ffeaa7, #fab1a0, #ff7675, #fd79a8)' }
    ];
    
    let currentColorIndex = 0;
    
    colorButton.addEventListener('click', function() {
        currentColorIndex = (currentColorIndex + 1) % colors.length;
        const newColor = colors[currentColorIndex];
        
        // Update CSS custom properties
        document.documentElement.style.setProperty('--primary', newColor.primary);
        document.documentElement.style.setProperty('--secondary', newColor.secondary);
        document.body.style.background = newColor.bg;
        document.body.style.backgroundSize = '400% 400%';
        
        // Button feedback
        colorButton.style.transform = 'scale(0.9)';
        setTimeout(() => {
            colorButton.style.transform = 'scale(1)';
        }, 150);
        
        // Spawn celebration effects
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                const rect = colorButton.getBoundingClientRect();
                const x = rect.left + rect.width / 2 + (Math.random() - 0.5) * 100;
                const y = rect.top + rect.height / 2 + (Math.random() - 0.5) * 50;
                spawnElement('star', x, y);
            }, i * 100);
        }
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