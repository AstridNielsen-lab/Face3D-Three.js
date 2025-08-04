// face3d.js
let scene, camera, renderer;
let wireframeMesh;

function init() {
    const container = document.getElementById('container');

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const geometry = new THREE.SphereGeometry(5, 32, 32);
    const wireframe = new THREE.WireframeGeometry(geometry);
    wireframeMesh = new THREE.LineSegments(wireframe);
    wireframeMesh.material.color.setHex(0xffffff);
    scene.add(wireframeMesh);

    camera.position.z = 15;

    window.addEventListener('resize', onWindowResize, false);
    animate();
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

init();

