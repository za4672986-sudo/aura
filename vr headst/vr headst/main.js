// Three.js Background Particle System
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#hero-canvas'),
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 5;

// Particles
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2000;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 15;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.005,
    color: 0xffffff,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Lights for material interactions (if needed later)
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(1, 1, 1);
scene.add(light);

// Mouse Movement Effect
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
});

// Animation Loop
const tick = () => {
    particlesMesh.rotation.y = mouseX * 0.0001;
    particlesMesh.rotation.x = -mouseY * 0.0001;

    renderer.render(scene, camera);
    window.requestAnimationFrame(tick);
};

tick();

// Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Entrance
const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } });

tl.to('.hero-content h1', { opacity: 1, y: 0, delay: 0.5 })
    .to('.hero-subtitle', { opacity: 1, y: 0 }, '-=1')
    .to('.hero-btns', { opacity: 1, y: 0 }, '-=1')
    .to('.hero-robot-container', { opacity: 1, scale: 1, duration: 2 }, '-=1.5');

// Reveal Sections on Scroll
gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });
});

// Magnetic Button Effect (Custom Implementation)
const btns = document.querySelectorAll('.btn-primary, .btn-cta');
btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.3,
            ease: 'power3.out'
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.3)'
        });
    });
});

// Glassmorphism reflection follow mouse
const glassCards = document.querySelectorAll('.service-card');
glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Auth Modal Logic
const authModal = document.getElementById('auth-modal');
const loginBtn = document.querySelector('.btn-login');
const closeModal = document.querySelector('.close-modal');

if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        authModal.classList.add('active');
    });
}

if (closeModal) {
    closeModal.addEventListener('click', () => {
        authModal.classList.remove('active');
    });
}

window.addEventListener('click', (e) => {
    if (e.target === authModal) authModal.classList.remove('active');
});

// Form Submission (Visual Only)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        btn.textContent = 'Message Sent';
        btn.style.background = '#00f2ff';
        contactForm.reset();
    });
}

// AURA AI Interaction Logic
const aiTrigger = document.querySelector('.ai-trigger');
const aiChat = document.querySelector('.ai-chat-container');
const aiClose = document.querySelector('.close-ai');
const aiForm = document.getElementById('ai-input-form');
const aiInput = document.getElementById('ai-input');
const aiMessages = document.getElementById('ai-messages');

if (aiTrigger) {
    aiTrigger.addEventListener('click', () => {
        aiChat.classList.toggle('active');
    });
}

if (aiClose) {
    aiClose.addEventListener('click', () => {
        aiChat.classList.remove('active');
    });
}

const addMessage = (text, sender) => {
    const msg = document.createElement('div');
    msg.className = `ai-message ${sender}`;
    msg.textContent = text;
    aiMessages.appendChild(msg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
};

const getAIResponse = (input) => {
    const query = input.toLowerCase();
    if (query.includes('service') || query.includes('what do you do')) {
        return "At AURA, we provide high-end Digital Strategy, Product Design, Graphic Design, and precision Development. Our mission is to elevate your brand.";
    }
    if (query.includes('pricing') || query.includes('cost') || query.includes('investment')) {
        return "Our bespoke solutions start at $10k. We focus on premium quality and cinematic narratives for forward-thinking brands.";
    }
    if (query.includes('book') || query.includes('contact') || query.includes('intake')) {
        return "I would be delighted to help you start your journey. Please click the 'BOOK AN INTAKE' button on our main page to schedule a session.";
    }
    return "That's an interesting inquiry. Our team specializes in minimal, futuristic design. Would you like to explore our portfolio or book an intake session?";
};

if (aiForm) {
    aiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = aiInput.value.trim();
        if (text) {
            addMessage(text, 'user');
            aiInput.value = '';

            setTimeout(() => {
                const response = getAIResponse(text);
                addMessage(response, 'bot');
            }, 800);
        }
    });
}

// Suggestion Buttons
document.querySelectorAll('.ai-suggest-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const text = btn.textContent;
        addMessage(text, 'user');
        setTimeout(() => {
            const response = getAIResponse(text);
            addMessage(response, 'bot');
        }, 800);
    });
});
