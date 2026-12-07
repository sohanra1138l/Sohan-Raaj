const projects = [
    {
        id: 1,
        title: "Unicare - Campus Complaint Management Portal & Interactive Street View",
        desc: "Engineered a web-based student and faculty complaint management portal tailored for RV University using PHP, MySQL, and XAMPP. Designed an interactive node-based Campus Street View system mapping 130+ sequential campus frames onto an interactive campus map with clickable animated dots, keyboard navigation (WASD/Arrows), and direct issue-reporting links. Built Python automation scripts to extract video frames and batch-rename image assets.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Python", "XAMPP"],
        icon: "🏫",
        type: "Full-Stack Web",
        date: "Nov 2026",
        links: [
            { text: "View Project", url: "#" },
            { text: "GitHub", url: "#" }
        ]
    },
    {
        id: 2,
        title: "BEAT THE BOOM - Interactive Hardware Puzzle Game",
        desc: "Co-developed a two-stage physical puzzle game under SR CREATIONS in association with RV University alongside a 5-member student team. Integrated a 128x64 I2C OLED display, TM1637 countdown timer, 4x4 membrane keypad, buzzer, and 4-wire defusal circuit on an Arduino Mega 2560. Programmed procedural, non-repeating 6-digit riddles, color-coded wire-defusal logic, and audible startup animations; authored Design Thinking documentation, rulebooks, and packaging designs.",
        tech: ["Arduino Mega 2560", "Embedded C++", "Wokwi", "Hardware Design", "OLED I2C", "TM1637"],
        icon: "🎮",
        type: "Embedded Systems",
        date: "Nov 2026",
        links: [
            { text: "View Project", url: "#" },
            { text: "GitHub", url: "#" }
        ]
    },
    {
        id: 3,
        title: "Smart Classroom Automation Prototype",
        desc: "Prototyped a motion-triggered classroom lighting and servo actuation system designed to automate room utilities and reduce energy waste based on real-time occupancy detection using PIR motion sensors and servo motors.",
        tech: ["Arduino", "PIR Motion Sensor", "Servo Motors", "Embedded C++"],
        icon: "🤖",
        type: "IoT & Automation",
        date: "Nov 2026",
        links: [
            { text: "View Project", url: "#" },
            { text: "GitHub", url: "#" }
        ]
    },
    {
        id: 4,
        title: "Arduino Chrome Dinosaur Game Replica",
        desc: "Recreated the classic endless-runner Chrome Dinosaur game on embedded hardware, handling real-time OLED graphics rendering, obstacle collision logic, and keypad input responsiveness on Arduino Mega 2560 with 128x64 OLED display.",
        tech: ["Arduino Mega 2560", "128x64 OLED", "4x4 Keypad", "Embedded C++"],
        icon: "🦖",
        type: "Embedded Gaming",
        date: "Oct-Nov 2026",
        links: [
            { text: "View Project", url: "#" },
            { text: "GitHub", url: "#" }
        ]
    },
    {
        id: 5,
        title: "Python Automation Scripts & Local Voice Assistant",
        desc: "Built a desktop File Organizer utility to automatically categorize files in the Downloads directory with diagnostic logging, alongside CLI mini-games. Explored setting up a local Windows voice-controlled assistant ('Jarvis') integrating terminal command execution and custom voice synthesis workflows.",
        tech: ["Python", "Windows CLI", "Local Automation", "Voice Synthesis"],
        icon: "🐍",
        type: "Python Automation",
        date: "Nov 2026",
        links: [
            { text: "View Project", url: "#" },
            { text: "GitHub", url: "#" }
        ]
    },
    {
        id: 6,
        title: "UNO: Rolling Chaos - Tabletop & Electronic Game Concept",
        desc: "Created an original tabletop card game variant incorporating a custom 8-sided die rule system and interactive electronic board game mechanics. Designed game rules, prototyped electronic components, and developed packaging concepts.",
        tech: ["Game Design", "Prototyping", "Electronic Board", "Custom Dice System"],
        icon: "🎲",
        type: "Game Design",
        date: "Sep 2026",
        links: [
            { text: "View Project", url: "#" },
            { text: "GitHub", url: "#" }
        ]
    }
];

const skillsData = {
    programming: [
        { name: "Python", level: 90 },
        { name: "C", level: 85 },
        { name: "Embedded C++", level: 80 },
        { name: "PHP", level: 75 },
        { name: "SQL", level: 80 },
        { name: "HTML5", level: 90 },
        { name: "CSS3", level: 85 },
        { name: "JavaScript", level: 80 }
    ],
    embedded: [
        { name: "Arduino Uno", level: 90 },
        { name: "Arduino Mega 2560", level: 95 },
        { name: "ESP32", level: 80 },
        { name: "PIR Sensors", level: 85 },
        { name: "Servo Motors", level: 85 },
        { name: "OLED Displays (I2C)", level: 90 },
        { name: "TM1637 4-Digit", level: 85 },
        { name: "Membrane Keypads", level: 85 },
        { name: "Buzzers", level: 90 },
        { name: "Breadboard Prototyping", level: 95 }
    ],
    tools: [
        { name: "VS Code", level: 95 },
        { name: "Git & GitHub", level: 90 },
        { name: "XAMPP (Apache, MySQL, PHP)", level: 85 },
        { name: "Arduino IDE", level: 95 },
        { name: "Wokwi Simulator", level: 85 },
        { name: "Linux CLI", level: 80 },
        { name: "VirtualBox / UTM", level: 75 }
    ],
    design: [
        { name: "Design Thinking", level: 85 },
        { name: "UI/UX Prototyping", level: 80 },
        { name: "Technical Presentations", level: 90 },
        { name: "Team Leadership", level: 85 },
        { name: "Event Organization", level: 80 }
    ]
};

const timelineData = [
    {
        date: "2026 - Present",
        role: "Founder & Lead Creator",
        org: "SR CREATIONS",
        desc: "Lead branding, hardware prototyping, web development, and creative asset production for collaborative student tech and game projects. Personal software, hardware & digital design studio."
    },
    {
        date: "Nov 2026",
        role: "Technical Seminar Speaker",
        org: "RV University",
        desc: "Delivered a technical seminar on PHP, server-side scripting, and client-server website architecture to peers."
    },
    {
        date: "Oct 2026",
        role: "Community Outreach Organizer",
        org: "Local Orphanage Initiative, Bengaluru",
        desc: "Co-organized and participated in a 5-student outreach project at a local orphanage in Bengaluru, designing and leading interactive games and activities for the children."
    },
    {
        date: "2026 - Present",
        role: "B.Sc. Data Science Student",
        org: "RV University (RVU)",
        desc: "First-year undergraduate focusing on programming fundamentals, web technologies, databases, and applied computing in Bengaluru. School of Computer Science & Engineering (SoCSE)."
    },
    {
        date: "Mar 2026",
        role: "2nd PUC Graduate",
        org: "Karnataka State Pre-University Board",
        desc: "Completed Physics, Chemistry, Mathematics & Computer Science (PCMC) with strong foundation in analytical thinking and computational concepts."
    }
];

const radarData = {
    labels: ['Web Development', 'Embedded Systems', 'Python Automation', 'Game Design', 'UI/UX Design', 'Team Leadership', 'Problem Solving'],
    datasets: [{
        label: 'Competency',
        data: [85, 90, 88, 80, 75, 85, 92],
        backgroundColor: 'rgba(0, 212, 170, 0.15)',
        borderColor: '#00d4aa',
        borderWidth: 2,
        pointBackgroundColor: '#00d4aa',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7
    }]
};

let particles = [];
let animationId = null;
let radarChart = null;

function init() {
    initParticles();
    initTheme();
    initNavigation();
    initHeroStats();
    renderProjects();
    renderSkills();
    renderTimeline();
    initRadarChart();
    initScrollReveal();
    initContactForm();
    initCustomCursor();
    initParallax();
    startParticleAnimation();
}

function initParticles() {
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const particleCount = Math.min(150, Math.floor((canvas.width * canvas.height) / 15000));

    for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle(canvas));
    }

    function createParticle(canvas) {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            radius: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.5 + 0.1,
            color: Math.random() > 0.5 ? '#00d4aa' : '#6366f1'
        };
    }

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.opacity;
            ctx.fill();
            ctx.globalAlpha = 1;
        });

        drawConnections();
    }

    function drawConnections() {
        const maxDist = 120;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDist) {
                    const opacity = (1 - dist / maxDist) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = '#00d4aa';
                    ctx.globalAlpha = opacity;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            }
        }
    }

    function animate() {
        drawParticles();
        animationId = requestAnimationFrame(animate);
    }

    animate();
}

function initTheme() {
    const toggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    toggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });
}

function initNavigation() {
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('navLinks');

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            nav.style.background = 'rgba(17, 17, 26, 0.95)';
            nav.style.boxShadow = 'var(--shadow-md)';
        } else {
            nav.style.background = 'var(--glass-bg)';
            nav.style.boxShadow = 'none';
        }
        lastScroll = currentScroll;
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 80;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
            mobileMenu.classList.remove('active');
            mobileBtn.classList.remove('active');
        });
    });

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        mobileBtn.classList.toggle('active');
    });

    window.addEventListener('scroll', () => {
        let current = '';
        document.querySelectorAll('section[id]').forEach(section => {
            const top = section.offsetTop - 100;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    });
}

function initHeroStats() {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

function animateNumber(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const start = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(target * eased);
        el.textContent = current;
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target;
        }
    }
    requestAnimationFrame(update);
}

function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = projects.map((project, index) => `
        <article class="project-card reveal" style="transition-delay: ${index * 100}ms">
            <div class="project-header">
                <div class="project-icon">${project.icon}</div>
                <div class="project-meta">
                    <span class="project-date">${project.date}</span>
                    <span class="project-type">${project.type}</span>
                </div>
            </div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.desc}</p>
            <div class="project-tech">
                ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            <div class="project-links">
                ${project.links.map(l => `<a href="${l.url}" class="project-link">${l.text} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>`).join('')}
            </div>
        </article>
    `).join('');
}

function renderSkills() {
    const containers = {
        programming: document.getElementById('skillsProgramming'),
        embedded: document.getElementById('skillsEmbedded'),
        tools: document.getElementById('skillsTools'),
        design: document.getElementById('skillsDesign')
    };

    Object.entries(skillsData).forEach(([category, skills]) => {
        if (containers[category]) {
            containers[category].innerHTML = skills.map((skill, i) => `
                <span class="skill-pill" style="transition-delay: ${i * 30}ms" title="Proficiency: ${skill.level}%">${skill.name}</span>
            `).join('');
        }
    });
}

function renderTimeline() {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = timelineData.map((item, index) => `
        <div class="timeline-item reveal" style="transition-delay: ${index * 150}ms">
            <div class="timeline-dot"></div>
            <span class="timeline-date">${item.date}</span>
            <div class="timeline-content">
                <h4 class="timeline-role">${item.role}</h4>
                <p class="timeline-org">${item.org}</p>
                <p class="timeline-desc">${item.desc}</p>
            </div>
        </div>
    `).join('');
}

function initRadarChart() {
    const ctx = document.getElementById('skillRadar').getContext('2d');

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
    const textColor = isDark ? '#a0a0b0' : '#505060';

    radarChart = new Chart(ctx, {
        type: 'radar',
        data: radarData,
        options: {
            responsive: true,
            maintainAspectRatio: true,
            elements: {
                line: { tension: 0.4 }
            },
            scales: {
                r: {
                    angleLines: { color: gridColor },
                    grid: { color: gridColor },
                    suggestedMin: 0,
                    suggestedMax: 100,
                    pointLabels: {
                        font: { family: "'Space Grotesk', sans-serif", size: 11, weight: 500 },
                        color: textColor,
                        padding: 16
                    },
                    ticks: {
                        display: false,
                        stepSize: 20
                    }
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: isDark ? '#1a1a2e' : '#fff',
                    titleColor: isDark ? '#f0f0f5' : '#1a1a2e',
                    bodyColor: isDark ? '#a0a0b0' : '#505060',
                    borderColor: '#00d4aa',
                    borderWidth: 1,
                    padding: 12,
                    titleFont: { family: "'Space Grotesk', sans-serif", size: 13, weight: 600 },
                    bodyFont: { family: "'JetBrains Mono', monospace", size: 12 }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    });
}

function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span>Sending...</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>';
        btn.disabled = true;

        await new Promise(r => setTimeout(r, 1500));

        btn.innerHTML = '<span>Sent!</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        btn.style.background = 'linear-gradient(135deg, #00d4aa, #6366f1)';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            btn.style.background = '';
            form.reset();
        }, 3000);
    });
}

function initCustomCursor() {
    const glow = document.getElementById('cursorGlow');
    const dot = document.getElementById('cursorDot');

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;
    let dotX = 0, dotY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;
        dotX += (mouseX - dotX) * 0.3;
        dotY += (mouseY - dotY) * 0.3;

        glow.style.transform = `translate(${glowX - 150}px, ${glowY - 150}px)`;
        dot.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const interactiveElements = 'a, button, .project-card, .skill-pill, .float-card, .social-link, .nav-link, .theme-toggle, .contact-card, .highlight-item, .info-card, .btn';
    document.querySelectorAll(interactiveElements).forEach(el => {
        el.addEventListener('mouseenter', () => {
            glow.style.width = '400px';
            glow.style.height = '400px';
            dot.style.width = '12px';
            dot.style.height = '12px';
        });
        el.addEventListener('mouseleave', () => {
            glow.style.width = '300px';
            glow.style.height = '300px';
            dot.style.width = '8px';
            dot.style.height = '8px';
        });
    });
}

function initParallax() {
    const orbs = document.querySelectorAll('.orb');
    const floatCards = document.querySelectorAll('.float-card');

    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        orbs.forEach((orb, i) => {
            const factor = (i + 1) * 15;
            orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
        });

        floatCards.forEach((card, i) => {
            const depth = parseFloat(card.dataset.depth) || 1;
            const factor = depth * 8;
            const currentTransform = card.style.transform;
            const translateMatch = currentTransform.match(/translate\(([^)]+)\)/);
            const baseTranslate = translateMatch ? translateMatch[1] : '0px, 0px';
            card.style.transform = `${baseTranslate} translate(${x * factor}px, ${y * factor}px)`;
        });
    });
}

function startParticleAnimation() {
    // Already started in initParticles
}

document.addEventListener('DOMContentLoaded', init);

window.addEventListener('beforeunload', () => {
    if (animationId) cancelAnimationFrame(animationId);
});

// Chart.js minimal implementation for radar chart
class Chart {
    constructor(ctx, config) {
        this.ctx = ctx;
        this.config = config;
        this.data = config.data;
        this.options = config.options;
        this.animationFrame = null;
        this.animationProgress = 0;
        this.draw();
    }

    draw() {
        const { ctx } = this;
        const { data, options } = this.config;
        const canvas = ctx.canvas;
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) / 2 - 40;

        ctx.clearRect(0, 0, width, height);

        const labels = data.labels;
        const dataset = data.datasets[0];
        const values = dataset.data;
        const steps = options.scales.r.ticks.stepSize || 20;
        const maxValue = options.scales.r.suggestedMax || 100;
        const angleStep = (Math.PI * 2) / labels.length;

        // Draw grid circles
        ctx.strokeStyle = options.scales.r.grid.color;
        ctx.lineWidth = 1;
        for (let i = 1; i <= maxValue / steps; i++) {
            const r = (radius * i * steps) / maxValue;
            ctx.beginPath();
            ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Draw angle lines
        ctx.strokeStyle = options.scales.r.angleLines.color;
        labels.forEach((label, i) => {
            const angle = angleStep * i - Math.PI / 2;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(x, y);
            ctx.stroke();

            // Draw labels
            const labelRadius = radius + 20;
            const lx = centerX + Math.cos(angle) * labelRadius;
            const ly = centerY + Math.sin(angle) * labelRadius;
            ctx.fillStyle = options.scales.r.pointLabels.color;
            ctx.font = `${options.scales.r.pointLabels.font.weight} ${options.scales.r.pointLabels.font.size}px ${options.scales.r.pointLabels.font.family}`;
            ctx.textAlign = Math.cos(angle) > 0 ? 'left' : Math.cos(angle) < 0 ? 'right' : 'center';
            ctx.textBaseline = Math.sin(angle) > 0 ? 'top' : Math.sin(angle) < 0 ? 'bottom' : 'middle';
            ctx.fillText(label, lx, ly);
        });

        // Draw data polygon
        const animatedValues = values.map(v => v * this.animationProgress);
        ctx.beginPath();
        animatedValues.forEach((value, i) => {
            const angle = angleStep * i - Math.PI / 2;
            const r = (radius * value) / maxValue;
            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.closePath();

        // Fill
        ctx.fillStyle = dataset.backgroundColor;
        ctx.fill();

        // Stroke
        ctx.strokeStyle = dataset.borderColor;
        ctx.lineWidth = dataset.borderWidth;
        ctx.stroke();

        // Draw points
        animatedValues.forEach((value, i) => {
            const angle = angleStep * i - Math.PI / 2;
            const r = (radius * value) / maxValue;
            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;
            ctx.beginPath();
            ctx.arc(x, y, dataset.pointRadius, 0, Math.PI * 2);
            ctx.fillStyle = dataset.pointBackgroundColor;
            ctx.fill();
            ctx.strokeStyle = dataset.pointBorderColor;
            ctx.lineWidth = dataset.pointBorderWidth;
            ctx.stroke();
        });

        // Animate
        if (this.animationProgress < 1) {
            this.animationProgress += 0.02;
            this.animationFrame = requestAnimationFrame(() => this.draw());
        }
    }

    destroy() {
        if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
    }

    update() {
        this.animationProgress = 0;
        this.draw();
    }
}

// Re-init radar on theme change
const observer = new MutationObserver(() => {
    if (radarChart) {
        radarChart.destroy();
        initRadarChart();
    }
});
observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });