import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function initHome() {
    const mainContent = document.getElementById('app');
    mainContent.innerHTML = `
        <!-- Hero Section -->
        <section id="hero" class="relative min-h-screen flex flex-col justify-center items-center py-24 px-6 lg:px-20 gap-8">
            <h1 class="text-5xl md:text-7xl font-orbitron font-bold text-neon-blue mb-6 hero-title text-center">
                Welcome to the Future of Gaming
            </h1>
            <p class="text-xl md:text-2xl text-white/70 font-inter mb-10 text-center max-w-2xl hero-text">
                Experience the next generation of digital interaction
            </p>
            <button class="btn-primary hero-cta morph-btn magnetic ripple glow text-lg px-10 py-4" data-scroll-to="#features">
                Explore Now
            </button>
            <div class="mt-12 animate-bounce text-neon-blue/70">
                <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 5v14m7-7-7 7-7-7"/></svg>
            </div>
        </section>

        <!-- Features Section -->
        <section id="features" class="py-20 bg-black/80 w-full">
            <div class="container mx-auto px-4">
                <h2 class="text-4xl font-orbitron font-bold text-neon-blue mb-12 text-center">Why Infinity Evolve?</h2>
                <div class="grid md:grid-cols-3 gap-10">
                    <div class="feature-card glass p-8 rounded-xl flex flex-col items-center text-center">
                        <div class="text-5xl mb-4">⚡</div>
                        <h3 class="text-2xl font-bold mb-2">Immersive Animations</h3>
                        <p class="text-white/70">Stunning GSAP-powered transitions and effects for a futuristic feel.</p>
                    </div>
                    <div class="feature-card glass p-8 rounded-xl flex flex-col items-center text-center">
                        <div class="text-5xl mb-4">🎮</div>
                        <h3 class="text-2xl font-bold mb-2">Next-Gen Gaming</h3>
                        <p class="text-white/70">Cutting-edge games and experiences that push the boundaries of digital entertainment.</p>
                    </div>
                    <div class="feature-card glass p-8 rounded-xl flex flex-col items-center text-center">
                        <div class="text-5xl mb-4">🌐</div>
                        <h3 class="text-2xl font-bold mb-2">Community Driven</h3>
                        <p class="text-white/70">A vibrant, inclusive community at the heart of every project and event.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Animated Stats Section -->
        <section id="stats" class="py-20 w-full">
            <div class="container mx-auto px-4">
                <div class="grid md:grid-cols-3 gap-10 text-center">
                    <div class="stat-card">
                        <div class="text-5xl font-orbitron text-neon-blue mb-2 stat-number" data-target="50000">0</div>
                        <div class="text-white/70">Active Users</div>
                    </div>
                    <div class="stat-card">
                        <div class="text-5xl font-orbitron text-neon-purple mb-2 stat-number" data-target="120">0</div>
                        <div class="text-white/70">Games Launched</div>
                    </div>
                    <div class="stat-card">
                        <div class="text-5xl font-orbitron text-neon-pink mb-2 stat-number" data-target="15">0</div>
                        <div class="text-white/70">Awards Won</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- The Infinity Universe (Games Section) -->
        <section id="universe" class="min-h-screen flex flex-col justify-center items-center px-6 lg:px-20 gap-16 py-20">
            <h2 class="text-4xl font-orbitron font-bold text-neon-blue mb-12 text-center">The Infinity Universe</h2>
            <div class="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
                <!-- Project NEXT -->
                <div class="game-card bg-black/80 rounded-2xl p-8 flex flex-col items-start shadow-glow relative magnetic fade-up">
                    <div class="absolute -inset-2 -z-10 blur-2xl bg-neon-blue/20 rounded-2xl"></div>
                    <h3 class="text-2xl font-orbitron font-bold text-neon-blue mb-4 game-title">Project NEXT</h3>
                    <p class="text-white/70 font-inter mb-2">A first-person social competitive shooter where style meets strategy and every interaction feels personal.</p>
                </div>
                <!-- Project LUCID -->
                <div class="game-card bg-black/80 rounded-2xl p-8 flex flex-col items-start shadow-glow relative magnetic fade-up">
                    <div class="absolute -inset-2 -z-10 blur-2xl bg-neon-purple/20 rounded-2xl"></div>
                    <h3 class="text-2xl font-orbitron font-bold text-neon-blue mb-4 game-title">Project LUCID</h3>
                    <p class="text-white/70 font-inter mb-2">A first-person psychological thriller that fractures the boundary between reality and illusion.</p>
                </div>
                <!-- Coming Soon -->
                <div class="game-card bg-black/80 rounded-2xl p-8 flex flex-col items-start shadow-glow relative blur-sm opacity-60 pointer-events-none fade-up">
                    <div class="absolute -inset-2 -z-10 blur-2xl bg-white/10 rounded-2xl"></div>
                    <h3 class="text-2xl font-orbitron font-bold text-neon-blue mb-4 game-title">Coming Soon</h3>
                    <p class="text-white/50 font-inter mb-2">Stay tuned for the next evolution...</p>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section id="testimonials" class="py-20 bg-black/80 w-full">
            <div class="container mx-auto px-4">
                <h2 class="text-4xl font-orbitron font-bold text-neon-blue mb-12 text-center">What Our Users Say</h2>
                <div class="grid md:grid-cols-3 gap-10">
                    <div class="testimonial-card glass p-8 rounded-xl flex flex-col items-center text-center">
                        <div class="w-16 h-16 rounded-full bg-neon-blue/20 flex items-center justify-center mb-4">
                            <span class="text-3xl">👾</span>
                        </div>
                        <p class="text-white/80 mb-4">“Infinity Evolve is a game-changer! The animations and community are top-notch.”</p>
                        <div class="text-neon-blue font-bold">Alex R.</div>
                    </div>
                    <div class="testimonial-card glass p-8 rounded-xl flex flex-col items-center text-center">
                        <div class="w-16 h-16 rounded-full bg-neon-purple/20 flex items-center justify-center mb-4">
                            <span class="text-3xl">🎲</span>
                        </div>
                        <p class="text-white/80 mb-4">“The games are so immersive and the site feels alive. Love the futuristic vibe!”</p>
                        <div class="text-neon-purple font-bold">Priya S.</div>
                    </div>
                    <div class="testimonial-card glass p-8 rounded-xl flex flex-col items-center text-center">
                        <div class="w-16 h-16 rounded-full bg-neon-pink/20 flex items-center justify-center mb-4">
                            <span class="text-3xl">🚀</span>
                        </div>
                        <p class="text-white/80 mb-4">“A must-visit for anyone who loves innovation and gaming. Highly recommended!”</p>
                        <div class="text-neon-pink font-bold">Jordan M.</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="w-full py-6 px-6 lg:px-20 flex flex-col md:flex-row items-center justify-between border-t border-white/10 bg-black/80 mt-12">
            <div class="text-neon-blue font-orbitron text-xl font-bold mb-2 md:mb-0">INFINITY EVOLVE</div>
            <div class="flex gap-6 text-white/50 text-sm">
                <a href="#" class="hover:text-neon-blue transition-colors">Twitter</a>
                <a href="#" class="hover:text-neon-blue transition-colors">Discord</a>
                <a href="#" class="hover:text-neon-blue transition-colors">YouTube</a>
            </div>
            <div class="text-white/30 text-xs mt-2 md:mt-0">&copy; 2024 Infinity Evolve. All rights reserved.</div>
        </footer>
    `;

    // GSAP Animations for fade/slide-in
    setTimeout(() => {
        gsap.utils.toArray('.feature-card').forEach((el, i) => {
            gsap.from(el, {
                opacity: 0, y: 50, duration: 1, delay: 0.2 + i * 0.2, ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                }
            });
        });
        gsap.utils.toArray('.stat-card').forEach((el, i) => {
            gsap.from(el, {
                opacity: 0, y: 50, duration: 1, delay: 0.2 + i * 0.2, ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                }
            });
        });
        gsap.utils.toArray('.game-card').forEach((el, i) => {
            gsap.from(el, {
                opacity: 0, y: 50, duration: 1, delay: 0.2 + i * 0.2, ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                }
            });
        });
        gsap.utils.toArray('.testimonial-card').forEach((el, i) => {
            gsap.from(el, {
                opacity: 0, y: 50, duration: 1, delay: 0.2 + i * 0.2, ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                }
            });
        });
    }, 100);

    // Animated Stats Counter
    document.querySelectorAll('.stat-number').forEach(stat => {
        const target = +stat.getAttribute('data-target');
        let count = 0;
        const increment = Math.ceil(target / 100);
        function updateCounter() {
            count += increment;
            if (count > target) count = target;
            stat.textContent = count.toLocaleString();
            if (count < target) {
                requestAnimationFrame(updateCounter);
            }
        }
        updateCounter();
    });

    // Smooth scroll for CTA button and nav triggers
    document.querySelectorAll('[data-scroll-to]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(btn.getAttribute('data-scroll-to'));
            if (target) {
                const y = target.getBoundingClientRect().top + window.scrollY - 70;
                gsap.to(window, {
                    duration: 1,
                    scrollTo: { y: y },
                    ease: 'power3.inOut'
                });
            }
        });
    });
} 