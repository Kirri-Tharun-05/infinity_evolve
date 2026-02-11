import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initServices() {
    const services = [
        {
            title: "Web Development",
            description: "Custom websites and web applications built with modern technologies",
            icon: "💻",
            features: ["Responsive Design", "Modern Frameworks", "Performance Optimization"]
        },
        {
            title: "UI/UX Design",
            description: "User-centered design solutions that create engaging experiences",
            icon: "🎨",
            features: ["User Research", "Wireframing", "Prototyping"]
        },
        {
            title: "Digital Marketing",
            description: "Strategic marketing solutions to grow your online presence",
            icon: "📈",
            features: ["SEO Optimization", "Social Media", "Content Strategy"]
        },
        {
            title: "Mobile Development",
            description: "Native and cross-platform mobile applications",
            icon: "📱",
            features: ["iOS Development", "Android Development", "Cross-platform"]
        }
    ];

    const content = `
        <div class="min-h-screen bg-black text-white py-20">
            <div class="container mx-auto px-4">
                <h1 class="text-5xl font-bold mb-4 text-center" data-split-text>Our Services</h1>
                <p class="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto" data-split-text>
                    Transforming ideas into digital reality with cutting-edge solutions
                </p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    ${services.map((service, index) => `
                        <div class="service-card bg-gray-900 p-8 rounded-lg transform hover:scale-105 transition-all duration-300" data-tilt>
                            <div class="text-4xl mb-4">${service.icon}</div>
                            <h3 class="text-2xl font-bold mb-4">${service.title}</h3>
                            <p class="text-gray-400 mb-6">${service.description}</p>
                            <ul class="space-y-2">
                                ${service.features.map(feature => `
                                    <li class="flex items-center">
                                        <span class="text-neon-blue mr-2">→</span>
                                        ${feature}
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>

                <div class="cta-section text-center">
                    <h2 class="text-3xl font-bold mb-6" data-split-text>Ready to Start Your Project?</h2>
                    <a href="/contact" class="btn-primary inline-block px-8 py-4 bg-neon-blue text-black font-bold rounded-lg hover:bg-neon-purple transition-colors duration-300">
                        Get in Touch
                    </a>
                </div>
            </div>
        </div>
    `;

    document.querySelector('#app').innerHTML = content;

    // Animations
    gsap.from('.service-card', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.service-card',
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