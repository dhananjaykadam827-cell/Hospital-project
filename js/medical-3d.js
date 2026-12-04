// Three.js Medical Symbol Animation
let scene, camera, renderer, controls;
let caduceus, rod, wings, snakes;

function init() {
    // If Three.js is not available, skip initialization to avoid runtime errors
    if (typeof THREE === 'undefined') {
        return;
    }
    // Create scene
    scene = new THREE.Scene();
    scene.background = null;

    // Create camera
    const canvas = document.getElementById('medical-canvas');
    if (!canvas) return; // Exit if canvas not found

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const aspect = width / height;
    
    camera = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000);
    camera.position.set(0, 0, 8);

    // Create renderer
    renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true 
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0); // Transparent background
    canvas.appendChild(renderer.domElement);

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xffffff, 1, 100);
    pointLight.position.set(-5, -5, -5);
    scene.add(pointLight);

    // Create medical symbol
    createCaduceus();

    // Add controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2.0;
    controls.enableZoom = false;
    controls.minDistance = 5;
    controls.maxDistance = 10;

    // Handle window resize
    window.addEventListener('resize', onWindowResize, false);
}

function createCaduceus() {
    // Create rod
    const rodGeometry = new THREE.CylinderGeometry(0.05, 0.05, 2, 32);
    const rodMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x2196F3,
        metalness: 0.8,
        roughness: 0.2,
        shininess: 100
    });
    rod = new THREE.Mesh(rodGeometry, rodMaterial);
    scene.add(rod);

    // Create wings
    const wingGeometry = new THREE.ConeGeometry(0.5, 1, 32);
    const wingMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xffffff,
        metalness: 0.5,
        roughness: 0.3,
        shininess: 50
    });

    // Left wing
    const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
    leftWing.rotation.z = Math.PI / 4;
    leftWing.position.set(-0.5, 1, 0);
    scene.add(leftWing);

    // Right wing
    const rightWing = new THREE.Mesh(wingGeometry, wingMaterial);
    rightWing.rotation.z = -Math.PI / 4;
    rightWing.position.set(0.5, 1, 0);
    scene.add(rightWing);

    // Create snakes
    const snakeGeometry = new THREE.TorusGeometry(0.2, 0.05, 16, 100);
    const snakeMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x4CAF50,
        metalness: 0.7,
        roughness: 0.3,
        shininess: 80
    });

    // Left snake
    const leftSnake = new THREE.Mesh(snakeGeometry, snakeMaterial);
    leftSnake.rotation.x = Math.PI / 2;
    leftSnake.position.set(-0.2, 0.5, 0);
    scene.add(leftSnake);

    // Right snake
    const rightSnake = new THREE.Mesh(snakeGeometry, snakeMaterial);
    rightSnake.rotation.x = Math.PI / 2;
    rightSnake.position.set(0.2, 0.5, 0);
    scene.add(rightSnake);

    // Group all elements
    caduceus = new THREE.Group();
    caduceus.add(rod);
    caduceus.add(leftWing);
    caduceus.add(rightWing);
    caduceus.add(leftSnake);
    caduceus.add(rightSnake);
    scene.add(caduceus);

    // Center the caduceus
    caduceus.position.y = -1;
}

function animate() {
    requestAnimationFrame(animate);

    if (caduceus) {
        // Rotate caduceus
        caduceus.rotation.y += 0.005;
    }

    // Update controls
    if (controls) {
        controls.update();
    }

    // Render scene
    renderer.render(scene, camera);
}

function onWindowResize() {
    const canvas = document.getElementById('medical-canvas');
    if (!canvas) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    // Update camera
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    // Update renderer
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the scene
    init();
    animate();
}); 