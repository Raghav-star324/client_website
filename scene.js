import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class DentalScene {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(45, this.container.offsetWidth / this.container.offsetHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

        this.init();
    }

    init() {
        this.renderer.setSize(this.container.offsetWidth, this.container.offsetHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);

        this.camera.position.z = 5;

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);

        const spotLight = new THREE.SpotLight(0xffffff, 2);
        spotLight.position.set(5, 5, 5);
        spotLight.castShadow = true;
        this.scene.add(spotLight);

        const pointLight = new THREE.PointLight(0x0ea5e9, 2); // Teal glow
        pointLight.position.set(-3, -2, 2);
        this.scene.add(pointLight);

        // Add a soft rim light
        const rimLight = new THREE.PointLight(0xffffff, 1);
        rimLight.position.set(0, 0, -5);
        this.scene.add(rimLight);

        // Background Atmosphere (Subtle sphere)
        const bgGeo = new THREE.SphereGeometry(10, 32, 32);
        const bgMat = new THREE.MeshBasicMaterial({
            color: 0xf8fafc,
            side: THREE.BackSide,
            transparent: true,
            opacity: 0.5
        });
        const bg = new THREE.Mesh(bgGeo, bgMat);
        this.scene.add(bg);

        // Procedural "Tooth"
        this.createTooth();

        // Interaction
        this.mouse = new THREE.Vector2();
        this.targetRotation = new THREE.Vector2();

        window.addEventListener('mousemove', (e) => this.onMouseMove(e));
        window.addEventListener('resize', () => this.onResize());

        this.animate();
    }

    createTooth() {
        const group = new THREE.Group();

        // Material - Premium Enamel
        const material = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            metalness: 0.05,
            roughness: 0.05,
            transmission: 0.1,
            thickness: 0.5,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05,
            reflectivity: 1.0,
            sheen: 1.0,
            sheenColor: 0x0ea5e9
        });

        // Top Part (Crown) - More organic using a Lathe or multiple spheres
        const crownGeo = new THREE.IcosahedronGeometry(1.2, 4);
        const crown = new THREE.Mesh(crownGeo, material);
        crown.scale.set(1, 0.9, 1);

        // Root Parts
        const rootGeo = new THREE.CylinderGeometry(0.4, 0.1, 1.8, 32);

        const root1 = new THREE.Mesh(rootGeo, material);
        root1.position.set(0.45, -1.2, 0);
        root1.rotation.z = -0.25;

        const root2 = new THREE.Mesh(rootGeo, material);
        root2.position.set(-0.45, -1.2, 0);
        root2.rotation.z = 0.25;

        group.add(crown, root1, root2);
        this.tooth = group;
        this.scene.add(this.tooth);
    }

    onMouseMove(event) {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        this.targetRotation.x = this.mouse.y * 0.5;
        this.targetRotation.y = this.mouse.x * 0.5;
    }

    onResize() {
        this.camera.aspect = this.container.offsetWidth / this.container.offsetHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.container.offsetWidth, this.container.offsetHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        if (this.tooth) {
            // Smooth rotation towards mouse
            this.tooth.rotation.x += (this.targetRotation.x - this.tooth.rotation.x) * 0.05;
            this.tooth.rotation.y += (this.targetRotation.y - this.tooth.rotation.y) * 0.05;

            // Background slow spin
            this.tooth.rotation.y += 0.005;

            // Breathing effect
            const time = Date.now() * 0.001;
            this.tooth.position.y = Math.sin(time) * 0.1;
        }

        this.renderer.render(this.scene, this.camera);
    }
}
