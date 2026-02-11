import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initBlog() {
    const blogPosts = [
        {
            title: "The Future of Web Development",
            category: "Development",
            date: "March 15, 2024",
            image: "https://source.unsplash.com/random/800x600?coding",
            excerpt: "Exploring the latest trends and technologies shaping the future of web development...",
            author: "John Doe",
            readTime: "5 min read"
        },
        {
            title: "AI in Modern Applications",
            category: "Artificial Intelligence",
            date: "March 10, 2024",
            image: "https://source.unsplash.com/random/800x600?ai",
            excerpt: "How artificial intelligence is revolutionizing the way we build and use applications...",
            author: "Jane Smith",
            readTime: "7 min read"
        },
        {
            title: "Designing for Accessibility",
            category: "Design",
            date: "March 5, 2024",
            image: "https://source.unsplash.com/random/800x600?design",
            excerpt: "Best practices for creating inclusive and accessible digital experiences...",
            author: "Mike Johnson",
            readTime: "4 min read"
        },
        {
            title: "Mobile-First Development",
            category: "Development",
            date: "February 28, 2024",
            image: "https://source.unsplash.com/random/800x600?mobile",
            excerpt: "Why mobile-first development is crucial in today's digital landscape...",
            author: "Sarah Wilson",
            readTime: "6 min read"
        }
    ];

    const content = `
        <div class="min-h-screen bg-black text-white py-20">
            <div class="container mx-auto px-4">
                <h1 class="text-5xl font-bold mb-4 text-center" data-split-text>Our Blog</h1>
                <p class="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto" data-split-text>
                    Insights, trends, and best practices in technology and design
                </p>

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div class="lg:col-span-2">
                        <div class="space-y-12">
                            ${blogPosts.map((post, index) => `
                                <article class="blog-post bg-gray-900 rounded-lg overflow-hidden" data-tilt>
                                    <div class="grid md:grid-cols-2 gap-6">
                                        <div class="relative overflow-hidden">
                                            <img src="${post.image}" alt="${post.title}" class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500">
                                        </div>
                                        <div class="p-6">
                                            <div class="flex items-center gap-4 mb-4">
                                                <span class="px-3 py-1 bg-neon-blue bg-opacity-20 text-neon-blue rounded-full text-sm">
                                                    ${post.category}
                                                </span>
                                                <span class="text-gray-400 text-sm">${post.date}</span>
                                            </div>
                                            <h2 class="text-2xl font-bold mb-4">${post.title}</h2>
                                            <p class="text-gray-400 mb-6">${post.excerpt}</p>
                                            <div class="flex items-center justify-between">
                                                <div class="flex items-center gap-2">
                                                    <div class="w-8 h-8 rounded-full bg-neon-purple"></div>
                                                    <span class="text-sm">${post.author}</span>
                                                </div>
                                                <span class="text-sm text-gray-400">${post.readTime}</span>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            `).join('')}
                        </div>
                    </div>

                    <div class="lg:col-span-1">
                        <div class="sticky top-20">
                            <div class="bg-gray-900 rounded-lg p-6 mb-8">
                                <h3 class="text-xl font-bold mb-4">Categories</h3>
                                <div class="space-y-2">
                                    <button class="w-full text-left px-4 py-2 rounded-lg hover:bg-neon-blue hover:text-black transition-colors">
                                        Development
                                    </button>
                                    <button class="w-full text-left px-4 py-2 rounded-lg hover:bg-neon-blue hover:text-black transition-colors">
                                        Design
                                    </button>
                                    <button class="w-full text-left px-4 py-2 rounded-lg hover:bg-neon-blue hover:text-black transition-colors">
                                        Artificial Intelligence
                                    </button>
                                    <button class="w-full text-left px-4 py-2 rounded-lg hover:bg-neon-blue hover:text-black transition-colors">
                                        Mobile Development
                                    </button>
                                </div>
                            </div>

                            <div class="bg-gray-900 rounded-lg p-6">
                                <h3 class="text-xl font-bold mb-4">Subscribe to Newsletter</h3>
                                <p class="text-gray-400 mb-4">Get the latest articles and insights delivered to your inbox.</p>
                                <form class="space-y-4">
                                    <input type="email" placeholder="Enter your email" class="w-full px-4 py-2 bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue">
                                    <button type="submit" class="w-full px-6 py-3 bg-neon-blue text-black font-bold rounded-lg hover:bg-neon-purple transition-colors">
                                        Subscribe
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.querySelector('#app').innerHTML = content;

    // Animations
    gsap.from('.blog-post', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.blog-post',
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