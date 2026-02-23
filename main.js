import { DentalScene } from './scene.js';
import { DentalAnimations } from './animations.js';

class App {
    constructor() {
        this.init();
    }

    async init() {
        console.log("Initializing Lumina Dental Experience...");

        // Start 3D Scene
        this.scene = new DentalScene('three-canvas-container');

        // Start Animations
        this.animations = new DentalAnimations();

        // Handle Form
        this.initForm();

        // Simulate Loading for "Bio-Sanitization" Feel
        this.handleLoader();
    }

    handleLoader() {
        const loader = document.getElementById('loader');

        // Give it a realistic feel
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 2000);
    }

    initForm() {
        const form = document.getElementById('appointment-form');
        const success = document.getElementById('form-success');

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                // Animate form away
                form.style.opacity = '0';
                form.style.transition = '0.5s';

                setTimeout(() => {
                    form.classList.add('hidden');
                    success.classList.remove('hidden');

                    // Trigger success animation
                    import('gsap').then(({ gsap }) => {
                        gsap.from(success, {
                            duration: 1,
                            scale: 0.8,
                            opacity: 0,
                            ease: "back.out(1.7)"
                        });
                    });
                }, 500);
            });
        }
    }
}

// Bootstrap Application
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
