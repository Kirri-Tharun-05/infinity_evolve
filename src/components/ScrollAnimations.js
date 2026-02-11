import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
    // Select all elements with the class 'fade-in-up' (or any other trigger class you prefer)
    // You should add 'fade-in-up' to the HTML elements you want to animate
    const fadeElements = document.querySelectorAll('.fade-in-up, h1, h2, h3, p, .btn-primary, img');

    fadeElements.forEach(element => {
        // Initial state: blurred and slightly down
        gsap.set(element, {
            autoAlpha: 0,
            y: 50,
            filter: 'blur(10px)',
            transformOrigin: 'center center'
        });

        // Animate to state: clear and in place
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%', // Trigger when the top of the element hits 85% of the viewport height
                end: 'top 50%',
                toggleActions: 'play none none reverse', // Play on enter, reverse on leave back up
                // markers: true // Uncomment for debugging
            },
            duration: 1.2,
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            ease: 'power3.out',
            stagger: 0.1 // Slight stagger if multiple elements are triggered at once (might need a parent wrapper for true stagger)
        });
    });

    // Parallax effect for sections with 'parallax-bg' class
    const parallaxSections = document.querySelectorAll('.parallax-img');
    parallaxSections.forEach(section => {
        gsap.to(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            },
            y: -50, // Move background up slightly slower than scroll
            ease: 'none'
        });
    });
}
