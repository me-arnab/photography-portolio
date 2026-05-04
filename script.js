// script.js

// =========================================
// NEW INTERACTIVE HERO CANVAS SYSTEM
// =========================================
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');

let particlesArray;

// Particle Object Definition
class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
        // Glow effect
        this.glow = 0;
        this.glowSpeed = Math.random() * 0.05 + 0.02;
    }
    // Method to draw individual particle
    draw() {
        ctx.beginPath();
        // Varying glow for macro texture feel
        this.glow += this.glowSpeed;
        const currentOpacity = Math.abs(Math.sin(this.glow)) * 0.5 + 0.2; 
        
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        
        // Match accent orange and text white
        if (this.color === 'white') {
            ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
        } else {
            ctx.fillStyle = `rgba(255, 106, 0, ${currentOpacity})`; // Accent Color
        }
        
        // Add a soft bokeh blur effect
        ctx.shadowBlur = this.size * 2;
        ctx.shadowColor = ctx.fillStyle;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset blur for next draw call
    }
    // Update particle position and handle mouse interaction
    update() {
        // Check if particle is still within canvas
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }

        // Mouse interaction (repulsion/depth)
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        // If mouse is near, gently push particle away
        if (distance < mouse.radius) {
            if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                this.x += 1;
            }
            if (mouse.x > this.x && this.x > this.size * 10) {
                this.x -= 1;
            }
            if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                this.y += 1;
            }
            if (mouse.y > this.y && this.y > this.size * 10) {
                this.y -= 1;
            }
        }
        
        // Normal move
        this.x += this.directionX;
        this.y += this.directionY;
        
        this.draw();
    }
}

// Mouse position tracker
let mouse = {
    x: null,
    y: null,
    radius: (canvas.height / 120) * (canvas.width / 120) // Attraction/Repulsion field
}

window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

// Initialize particle array
function init() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particlesArray = [];
    
    // Number of particles based on screen size (denser on desktop)
    let numberOfParticles = (canvas.height * canvas.width) / 15000;
    if (numberOfParticles > 150) numberOfParticles = 150; // Cap for performance

    for (let i = 0; i < numberOfParticles; i++) {
        let size = Math.random() * 5 + 1; // 1 to 6px
        let x = Math.random() * (window.innerWidth - size * 2) + size * 2;
        let y = Math.random() * (window.innerHeight - size * 2) + size * 2;
        
        // Slow drifting speed (0.1 to 0.6 speed)
        let directionX = (Math.random() * 0.5) - 0.25;
        let directionY = (Math.random() * 0.5) - 0.25;
        
        // Mix colors: 80% white, 20% accent orange
        let color = Math.random() > 0.8 ? 'accent' : 'white';

        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, innerWidth, innerHeight); // Clear canvas

    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
}

// Handle window resize
window.addEventListener('resize', function() {
    init(); // Re-initialize particles on resize
});

// Remove mouse tracking when mouse leaves window
window.addEventListener('mouseout', function() {
    mouse.x = undefined;
    mouse.y = undefined;
});

// START THE SYSTEM
init();
animate();

// =========================================
// GENERAL PAGE INTERACTION
// =========================================

// 1. Sticky Navbar
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});

// 2. Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 3. Lightbox Gallery Logic
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const captionText = document.getElementById('caption');

function openLightbox(element) {
    lightbox.style.display = 'flex';
    const img = element.querySelector('img');
    const altText = img.getAttribute('alt');
    
    lightboxImg.src = img.src;
    captionText.innerHTML = altText;
    document.body.style.overflow = 'hidden'; 
}

function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto'; 
}

lightbox.addEventListener('click', function(e) {
    if (e.target !== lightboxImg) {
        closeLightbox();
    }
});

// 4. Smooth Scrolling for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// 5. Gallery Filtering Logic
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(button => button.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.classList.remove('hide');
                item.classList.add('show');
            } else {
                item.classList.add('hide');
                item.classList.remove('show');
            }
        });
    });
});