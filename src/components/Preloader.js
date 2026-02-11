import { gsap } from 'gsap';

export function showPreloader(onComplete) {
  const preloader = document.createElement('div');
  preloader.id = 'preloader';
  // Ensure high z-index and black background
  preloader.className = 'fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black pointer-events-auto';

  preloader.innerHTML = `
        <div class="font-orbitron text-center tracking-widest relative z-10 w-full max-w-md px-6">
             <div class="mb-4 text-xs md:text-sm text-white/40 flex justify-between">
                 <span>SYSTEM_CHECK</span>
                 <span id="loader-percent">0%</span>
             </div>
             <div class="w-full h-[1px] bg-white/10 mb-8 relative overflow-hidden">
                 <div id="loader-progress" class="absolute top-0 left-0 h-full w-0 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
             </div>
             <div class="text-2xl md:text-4xl font-bold text-white mb-2 overflow-hidden">
                 <span class="inline-block" id="loader-title">INFINITY EVOLVE</span>
             </div>
             <div class="text-[10px] md:text-xs text-purple-400 tracking-[0.5em] opacity-0" id="loader-subtitle">
                 STUDIO CORE ONLINE
             </div>
        </div>
    `;
  document.body.appendChild(preloader);

  // Initial State
  const percentText = preloader.querySelector('#loader-percent');

  // Animation Timeline
  const tl = gsap.timeline({
    onComplete: () => {
      gsap.to(preloader, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          if (preloader.parentNode) preloader.remove();
          if (onComplete) onComplete();
        }
      });
    }
  });

  // 1. Progress Bar & Percent Counter (1.5s total)
  tl.to('#loader-progress', {
    width: '100%',
    duration: 1.5,
    ease: 'power2.inOut',
    onUpdate: function () {
      const progress = Math.round(this.progress() * 100);
      percentText.innerText = `${progress}%`;
    }
  })
    // 2. Reveal Title slightly before bar finishes
    .from('#loader-title', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, "-=0.8")
    // 3. Reveal Subtitle
    .to('#loader-subtitle', {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out'
    }, "-=0.2");
} 