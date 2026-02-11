import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VanillaTilt from 'vanilla-tilt';
import { showPreloader } from './components/Preloader';
import { initHoverFX } from './components/HoverFX';
import { initScrollAnimations } from './components/ScrollAnimations';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { TextScramble, initGradientText } from './components/TextScramble';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Mobile menu
const mobileMenu = {
    button: document.getElementById('mobile-menu-button'),
    menu: document.getElementById('mobile-menu'),
    init() {
        if (!this.button || !this.menu) return;

        this.button.addEventListener('click', () => {
            this.menu.classList.toggle('hidden');
            gsap.fromTo(this.menu,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.3 }
            );
        });

        // Close menu when a link is clicked
        this.menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                this.menu.classList.add('hidden');
            });
        });
    }
};

// Particle background
class ParticleBackground {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.init();
    }

    init() {
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.pointerEvents = 'none';
        document.body.appendChild(this.canvas);

        this.resize();
        this.createParticles();
        this.animate();

        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = 80;
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2,
                speedX: Math.random() * 0.5 - 0.25,
                speedY: Math.random() * 0.5 - 0.25,
                alpha: Math.random() * 0.5 + 0.1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;

            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.alpha})`;
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.animate());
    }
}

function initApp() {
    const mainContent = document.getElementById('app');

    // 1. Build the Single Page Layout
    mainContent.innerHTML = `
        <!-- HERO SECTION -->
        <section id="home" class="relative min-h-screen flex flex-col justify-center items-center py-24 px-6 lg:px-20 overflow-hidden bg-black">
            
            <!-- Digital Grid Background -->
            <div id="hero-bg-wrapper" class="absolute inset-0 z-0 opacity-20 pointer-events-none" 
                 style="background-image: linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px); background-size: 50px 50px; mask-image: radial-gradient(circle at center, black 40%, transparent 70%); -webkit-mask-image: radial-gradient(circle at center, black 40%, transparent 70%);">
            </div>

            <!-- CRT & Vignette Overlays -->
            <div class="absolute inset-0 z-[1] crt-overlay opacity-30 pointer-events-none"></div>
            <div class="absolute inset-0 z-[1] vignette pointer-events-none"></div>

            <div class="relative z-10 text-center flex flex-col items-center gap-6 max-w-5xl">
                <!-- System Status Tag -->
                <div class="flex items-center gap-3 mb-6 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md fade-in-up">
                    <span class="w-1.5 h-1.5 bg-white/50 rounded-full"></span>
                    <span class="text-white/60 font-orbitron tracking-[0.2em] text-xs md:text-sm">STUDIO CORE // ONLINE</span>
                </div>

                <!-- Minimalist Title -->
                <h1 id="hero-title" class="text-7xl md:text-9xl font-orbitron font-bold tracking-tighter text-white drop-shadow-2xl fade-in-up">
                    INFINITY <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-purple-500 to-indigo-600">EVOLVE</span>
                </h1>
                
                <!-- Techno Subtitle -->
                <div class="flex items-center gap-4 text-white/40 font-orbitron text-xs md:text-sm tracking-[0.2em] mb-12 fade-in-up">
                    <span>NEXT-GEN</span>
                    <span class="text-white/20">///</span>
                    <span>IMMERSIVE</span>
                    <span class="text-white/20">///</span>
                    <span>REALITY</span>
                </div>

                <div class="flex flex-col md:flex-row gap-6 fade-in-up">
                    <button class="hero-cta morph-btn magnetic ripple text-lg px-10 py-3 bg-white text-black font-bold font-orbitron hover:bg-gray-200 transition-colors rounded-sm tracking-widest" data-scroll-to="#about">
                        View More
                    </button>
                </div>
            </div>
            
            <div class="absolute bottom-10 animate-bounce text-white/30 z-10 cursor-pointer" data-scroll-to="#about">
                <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 5v14m7-7-7 7-7-7"/></svg>
            </div>
        </section>

        <!-- ABOUT SECTION -->
        <section id="about" class="min-h-screen py-24 px-6 lg:px-20 border-t border-white/5 bg-black">
            <div class="container mx-auto px-4">
                <!-- Header removed to match screenshot style if needed, or renamed. Keeping section clean. -->
                
                <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <!-- About Text -->
                    <div class="space-y-8 fade-in-up">
                        <div class="flex items-center gap-4 text-neon-blue/80 font-orbitron tracking-widest text-sm">
                            <span class="w-2 h-2 bg-neon-blue rounded-full pulse"></span>
                            <span>FILE: 01-GENESIS-LOG</span>
                        </div>
                        
                        <h2 class="text-4xl md:text-5xl font-bold font-orbitron text-white leading-tight">
                            FORGING <br>
                            <span class="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-purple-500">NEW REALITIES</span>
                        </h2>
                        
                        <div class="space-y-6 text-lg text-white/60 font-inter leading-relaxed">
                            <p>
                                <b>Infinity Evolve</b> is a newly established game development studio born from a passion for the extraordinary. 
                                We are a startup with a singular vision: to bridge the gap between indie creativity and AAA blockbuster immersion.
                            </p>
                            <p>
                                Our team of passionate developers is dedicated to crafting next-generation experiences. 
                                By harnessing cutting-edge technology and defying genre conventions, we build worlds that don't just entertain—they evolve.
                            </p>
                        </div>

                        <div class="pt-8 grid grid-cols-2 gap-6">
                            <div class="p-6 border border-white/10 bg-white/5 rounded-lg hover:border-neon-blue/50 transition-colors group">
                                <h3 class="text-2xl font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">INNOVATION</h3>
                                <p class="text-sm text-white/50">Pushing the boundaries of interactive storytelling.</p>
                            </div>
                            <div class="p-6 border border-white/10 bg-white/5 rounded-lg hover:border-purple-500/50 transition-colors group">
                                <h3 class="text-2xl font-bold text-white mb-2 group-hover:text-purple-500 transition-colors">PASSION</h3>
                                <p class="text-sm text-white/50">Built by gamers, for gamers. Uncompromising quality.</p>
                            </div>
                        </div>
                    </div>

                    <!-- Visual / Decoy -->
                    <div class="relative fade-in-up" data-tilt>
                        <div class="absolute -inset-2 bg-gradient-to-r from-neon-blue to-purple-600 rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500"></div>
                        <div class="relative rounded-2xl overflow-hidden border border-white/10 bg-black/50 backdrop-blur-sm">
                            <!-- Placeholder for About Image -->
                            <img src="assets/2.jpeg" class="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-700" alt="About Infinity Evolve">
                            
                            <div class="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent">
                                <div class="font-orbitron font-bold text-white mb-1">SYSTEM CORE</div>
                                <div class="text-xs text-neon-blue tracking-widest">STATUS: ONLINE</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- GAMES SECTION -->
        <section id="games" class="min-h-[60vh] py-24 px-6 lg:px-20 border-t border-white/5 bg-black flex flex-col items-center">
            <div class="container mx-auto px-4 w-full">
                 <h1 class="text-4xl md:text-5xl font-bold mb-16 text-center fade-in-up font-orbitron">OUR <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">GAMES</span></h1>
                 
                 <div class="max-w-7xl mx-auto w-full group cursor-pointer fade-in-up perspective-1000" data-tilt>
                     <div class="relative w-full aspect-[3/1] bg-gray-900 rounded-2xl overflow-hidden border border-white/10 group-hover:border-purple-500/50 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                          <!-- Image with Blending -->
                          <img src="assets/Img%20main%20page.png" class="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 mix-blend-overlay group-hover:mix-blend-normal transform group-hover:scale-105" alt="Project Lucid">
                          
                          <!-- Blending Gradients -->
                          <div class="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent opacity-100 group-hover:opacity-40 transition-opacity duration-500"></div>
                          <div class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-100"></div>
                          
                          <!-- Content -->
                          <div class="absolute inset-0 flex flex-col justify-end p-8 md:p-12 z-10 pointer-events-none">
                              <div class="mb-4 flex items-center gap-3 opacity-70 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                                   <div class="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse"></div>
                                   <span class="text-xs font-orbitron tracking-widest text-purple-400 border border-purple-500/30 px-3 py-1 rounded-full bg-purple-500/10">PRE-ALPHA</span>
                              </div>
                              <h2 class="text-5xl md:text-8xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50 group-hover:from-white group-hover:to-purple-400 transition-all duration-500 drop-shadow-lg">
                                  PROJECT LUCID
                              </h2>
                          </div>
                     </div>
                 </div>
            </div>
        </section>

        <!-- FOOTER -->
        <footer id="contact" class="w-full py-12 text-center border-t border-white/10 bg-black text-white/30 text-sm font-orbitron">
             <div class="flex flex-col items-center gap-4">
                <p>2026 INFINITY EVOLVE. ALL RIGHTS RESERVED.</p>
                <div class="flex gap-6 text-neon-blue/60">
                    <a href="#" class="hover:text-neon-blue transition-colors">TWITTER</a>
                    <a href="#" class="hover:text-neon-blue transition-colors">DISCORD</a>
                    <a href="#" class="hover:text-neon-blue transition-colors">CONTACT</a>
                </div>
             </div>
        </footer>
    `;

    // 2. Initialize Features for SPA

    // Enable Video Autoplay on Hover
    document.querySelectorAll('video').forEach(video => {
        video.parentElement.addEventListener('mouseenter', () => {
            video.play().catch(e => console.log('Autoplay prevented:', e));
        });
        video.parentElement.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
        });
    });

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"], [data-scroll-to]').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = trigger.getAttribute('href') || trigger.getAttribute('data-scroll-to');
            const target = document.querySelector(targetId);
            if (target) {
                gsap.to(window, {
                    duration: 1.2,
                    scrollTo: { y: target, offsetY: 0 },
                    ease: 'power3.inOut'
                });
            }
        });
    });

    // Re-initialize all effects
    initHoverFX();
    initScrollAnimations();

    // Custom Tilt for new elements
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
            max: 10,
            speed: 400,
            glare: true,
            'max-glare': 0.2
        });
    }

    // Initialize Text Scramble - Disabled to preserve static gradient styling
    // const el = document.getElementById('hero-title');
    // if (el) {
    //     const fx = new TextScramble(el);
    //     fx.setText('INFINITY EVOLVE');
    // }

    // Initialize Gradient Text Animation
    initGradientText();

    // Mouse Parallax Logic for Hero
    const heroSection = document.getElementById('home');
    const heroBg = document.getElementById('hero-bg-wrapper');

    if (heroSection && heroBg) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;

            gsap.to(heroBg, {
                x: -x,
                y: -y,
                duration: 1,
                ease: 'power2.out'
            });
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    showPreloader(() => {
        initApp();
        mobileMenu.init();
        new ParticleBackground();
    });
});