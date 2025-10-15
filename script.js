// Get elements
const consentBtn = document.getElementById('consentBtn');
const modal = document.getElementById('spookyModal');
const closeModalBtn = document.getElementById('closeModal');

// Add click event to consent button
consentBtn.addEventListener('click', function() {
    // Add a dramatic effect
    consentBtn.style.animation = 'none';
    setTimeout(() => {
        consentBtn.style.animation = '';
    }, 10);
    
    // Play a little vibration if supported
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100, 50, 200]);
    }
    
    // Show the modal after a brief delay
    setTimeout(() => {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }, 300);
});

// Close modal when clicking the close button
closeModalBtn.addEventListener('click', function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Re-enable scrolling
});

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Add some random spooky effects
function createFloatingEmoji() {
    const emojis = ['👻', '🎃', '🦇', '🕷️', '💀', '🕸️'];
    const emoji = document.createElement('div');
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.position = 'fixed';
    emoji.style.left = Math.random() * 100 + 'vw';
    emoji.style.top = '100vh';
    emoji.style.fontSize = '2rem';
    emoji.style.opacity = '0.3';
    emoji.style.zIndex = '1';
    emoji.style.pointerEvents = 'none';
    emoji.style.transition = 'all 8s linear';
    
    document.body.appendChild(emoji);
    
    setTimeout(() => {
        emoji.style.top = '-10vh';
        emoji.style.transform = `rotate(${Math.random() * 360}deg)`;
    }, 100);
    
    setTimeout(() => {
        emoji.remove();
    }, 8000);
}

// Create floating emojis periodically
setInterval(createFloatingEmoji, 3000);

// Add a spooky cursor effect
document.addEventListener('mousemove', function(e) {
    // Randomly add a small sparkle effect
    if (Math.random() > 0.95) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.fontSize = '1rem';
        sparkle.style.opacity = '0.8';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.transition = 'all 1s ease-out';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.style.opacity = '0';
            sparkle.style.transform = 'translateY(-30px)';
        }, 50);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
});

// Console Easter egg
console.log('%c👻 BOO! 👻', 'font-size: 50px; color: #ff4444; text-shadow: 0 0 10px #ff0000;');
console.log('%cYou found the secret console message!', 'font-size: 20px; color: #ffcc00;');
console.log('%cNow close this and go take the quiz... if you dare! 💀', 'font-size: 16px; color: #90ee90;');
