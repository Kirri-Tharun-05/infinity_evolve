import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initPortfolio() {
    const projects = [
        {
            title: "E-Commerce Platform",
            category: "web",
            image: "https://source.unsplash.com/random/800x600?ecommerce",
            description: "A modern e-commerce platform with real-time inventory management",
            technologies: ["React", "Node.js", "MongoDB"]
        },
        {
            title: "Mobile Banking App",
            category: "mobile",
            image: "https://source.unsplash.com/random/800x600?banking",
            description: "Secure and intuitive mobile banking application",
            technologies: ["React Native", "Firebase", "Redux"]
        },
        {
            title: "AI Dashboard",
            category: "web",
            image: "https://source.unsplash.com/random/800x600?dashboard",
            description: "Real-time analytics dashboard with AI insights",
            technologies: ["Vue.js", "Python", "TensorFlow"]
        },
        {
            title: "Fitness Tracker",
            category: "mobile",
            image: "https://source.unsplash.com/random/800x600?fitness",
            description: "Comprehensive fitness tracking and workout planning app",
            technologies: ["Flutter", "Firebase", "HealthKit"]
        },
        {
            title: "Smart Home Hub",
            category: "iot",
            image: "https://source.unsplash.com/random/800x600?smarthome",
            description: "Centralized control system for smart home devices",
            technologies: ["React", "Node.js", "MQTT"]
        },
        {
            title: "AR Shopping Experience",
            category: "ar",
            image: "https://source.unsplash.com/random/800x600?ar",
            description: "Augmented reality shopping experience for furniture",
            technologies: ["Unity", "ARKit", "C#"]
        }
    ];

    const content = `
        <div class="min-h-screen bg-black text-white py-20">
            <div class="container mx-auto px-4">
                <h1 class="text-5xl font-bold mb-4 text-center" data-split-text>Our Portfolio</h1>
                <p class="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto" data-split-text>
                    Explore our latest projects and innovative solutions
                </p>

                <div class="filter-buttons flex justify-center gap-4 mb-12">
                    <button class="filter-btn active px-6 py-2 rounded-full bg-neon-blue text-black font-bold" data-filter="all">All</button>
                    <button class="filter-btn px-6 py-2 rounded-full bg-gray-800 hover:bg-neon-purple transition-colors" data-filter="web">Web</button>
                    <button class="filter-btn px-6 py-2 rounded-full bg-gray-800 hover:bg-neon-purple transition-colors" data-filter="mobile">Mobile</button>
                    <button class="filter-btn px-6 py-2 rounded-full bg-gray-800 hover:bg-neon-purple transition-colors" data-filter="iot">IoT</button>
                    <button class="filter-btn px-6 py-2 rounded-full bg-gray-800 hover:bg-neon-purple transition-colors" data-filter="ar">AR/VR</button>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${projects.map((project, index) => `
                        <div class="project-card bg-gray-900 rounded-lg overflow-hidden" data-category="${project.category}" data-tilt>
                            <div class="relative overflow-hidden">
                                <img src="${project.image}" alt="${project.title}" class="w-full h-48 object-cover transform hover:scale-110 transition-transform duration-500">
                                <div class="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                                    <div class="absolute bottom-0 p-6">
                                        <h3 class="text-2xl font-bold mb-2">${project.title}</h3>
                                        <p class="text-gray-300 mb-4">${project.description}</p>
                                        <div class="flex flex-wrap gap-2">
                                            ${project.technologies.map(tech => `
                                                <span class="px-3 py-1 bg-neon-blue bg-opacity-20 text-neon-blue rounded-full text-sm">
                                                    ${tech}
                                                </span>
                                            `).join('')}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    document.querySelector('#app').innerHTML = content;

    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active', 'bg-neon-blue', 'text-black'));
            button.classList.add('active', 'bg-neon-blue', 'text-black');

            // Filter projects
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    gsap.to(card, {
                        opacity: 1,
                        scale: 1,
                        duration: 0.3
                    });
                } else {
                    gsap.to(card, {
                        opacity: 0.3,
                        scale: 0.95,
                        duration: 0.3
                    });
                }
            });
        });
    });

    // Initial animations
    gsap.from('.project-card', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.project-card',
            start: 'top bottom-=100',
            toggleActions: 'play none none reverse'
        }
    });

    // Initialize tilt effect
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
        max: 15,
        speed: 400,
        glare: true,
        'max-glare': 0.5
    });
} 