document.addEventListener('DOMContentLoaded', () => {
    // Particle System
    const canvas = document.getElementById('bgCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.color = `rgba(46, 213, 115, ${Math.random() * 0.3})`;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const initParticles = () => {
        particles = [];
        for (let i = 0; i < 100; i++) {
            particles.push(new Particle());
        }
    };
    initParticles();

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    };
    animate();

    // Mouse Parallax & Card Tilt
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        
        const bgGlow = document.querySelector('.bg-glow');
        if (bgGlow) bgGlow.style.transform = `translate(${moveX}px, ${moveY}px)`;
        
        document.querySelectorAll('.card').forEach(card => {
            const rect = card.getBoundingClientRect();
            const cardX = e.clientX - rect.left - rect.width / 2;
            const cardY = e.clientY - rect.top - rect.height / 2;
            
            // Only tilt if mouse is near or on the card
            const distance = Math.sqrt(cardX**2 + cardY**2);
            if (distance < 400) {
                const rotateX = cardY * -0.05;
                const rotateY = cardX * 0.05;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            } else {
                card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateY(0)`;
            }
        });
    });

    // Navigation Highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Chatbot Logic
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const closeChat = document.getElementById('closeChat');
    const sendBtn = document.getElementById('sendBtn');
    const userInput = document.getElementById('userInput');
    const chatMessages = document.getElementById('chatMessages');

    const botResponses = {
        'default': "That's a great question! For more details on sustainable building, I recommend exploring our Materials and Techniques sections.",
        'material': "Green materials like Bamboo and Mycelium are excellent for reducing carbon footprints. Which one interests you?",
        'technique': "Our favorite technique is Passive Solar Design. It can reduce energy costs by up to 40%!",
        'hello': "Hello! How can I assist you with your green building project today?",
        'help': "I can tell you about sustainable materials, energy-efficient techniques, or help you navigate the site.",
        'bamboo': "Bamboo is incredible! It grows up to 3 feet in a single day and has a tensile strength of 28,000 per square inch.",
        'solar': "Passive solar design uses a building's windows, walls, and floors to collect, store, reflect, and distribute solar energy."
    };

    const toggleChat = () => {
        chatWindow.classList.toggle('active');
    };

    chatToggle.addEventListener('click', toggleChat);
    closeChat.addEventListener('click', toggleChat);

    const addMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender);
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const handleSend = () => {
        const text = userInput.value.trim().toLowerCase();
        if (!text) return;

        addMessage(userInput.value, 'user');
        userInput.value = '';

        setTimeout(() => {
            let response = botResponses['default'];
            
            if (text.includes('hello') || text.includes('hi')) response = botResponses['hello'];
            else if (text.includes('material')) response = botResponses['material'];
            else if (text.includes('technique')) response = botResponses['technique'];
            else if (text.includes('bamboo')) response = botResponses['bamboo'];
            else if (text.includes('solar')) response = botResponses['solar'];
            else if (text.includes('help')) response = botResponses['help'];

            addMessage(response, 'bot');
        }, 600);
    };

    sendBtn.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});
