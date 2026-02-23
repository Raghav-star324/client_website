import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export class DentalAnimations {
    constructor() {
        this.initReveal();
        this.initStickyNav();
        this.initHoverEffects();
        this.initParallax();
    }

    initReveal() {
        // Text Reveal in Hero
        gsap.from(".reveal-text", {
            duration: 1.2,
            y: 100,
            opacity: 0,
            ease: "power4.out",
            stagger: 0.2
        });

        gsap.from(".fade-up", {
            duration: 1,
            y: 40,
            opacity: 0,
            ease: "power3.out",
            delay: 0.5,
            stagger: 0.2
        });

        // Section Scroll Reveals
        gsap.utils.toArray(".about-card").forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                duration: 0.8,
                y: 60,
                opacity: 0,
                ease: "power2.out",
                delay: i * 0.1
            });
        });

        gsap.utils.toArray(".treatment-card").forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                duration: 1,
                y: 100,
                opacity: 0,
                ease: "expo.out",
                delay: i * 0.2
            });
        });

        // Technology Section Reveal
        gsap.from(".tech-content", {
            scrollTrigger: {
                trigger: ".technology",
                start: "top 80%"
            },
            duration: 1,
            x: 50,
            opacity: 0,
            ease: "power2.out"
        });

        gsap.from(".tech-visual", {
            scrollTrigger: {
                trigger: ".technology",
                start: "top 80%"
            },
            duration: 1.5,
            scale: 0.8,
            opacity: 0,
            ease: "back.out(1.7)"
        });

        // Testimonials Reveal
        gsap.utils.toArray(".testimonial-card").forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 90%"
                },
                duration: 0.8,
                x: 40,
                opacity: 0,
                ease: "power1.out",
                delay: i * 0.2
            });
        });
    }

    initStickyNav() {
        ScrollTrigger.create({
            trigger: "body",
            start: "top top",
            end: 50,
            onLeave: () => document.getElementById("navbar").classList.add("scrolled"),
            onEnterBack: () => document.getElementById("navbar").classList.remove("scrolled")
        });
    }

    initHoverEffects() {
        const btns = document.querySelectorAll('.btn');
        btns.forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                gsap.to(btn, { scale: 1.05, duration: 0.3 });
            });
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, { scale: 1, duration: 0.3 });
            });
        });
    }

    initParallax() {
        gsap.utils.toArray("[data-speed]").forEach(el => {
            const speed = parseFloat(el.getAttribute("data-speed"));
            gsap.to(el, {
                y: (i, target) => -100 * (speed - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        });
    }
}
