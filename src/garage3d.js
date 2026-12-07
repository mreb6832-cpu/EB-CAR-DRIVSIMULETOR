
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js";

const canvas = document.getElementById("garageCanvas");

if (!canvas) {
  throw new Error("garageCanvas was not found.");
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080d16);
scene.fog = new THREE.Fog(0x080d16, 12, 35);

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(6, 3.2, 8);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.minDistance = 4;
controls.maxDistance = 14;
controls.maxPolarAngle = Math.PI / 2.05;
controls.target.set(0, 1, 0);

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 1.4));

const mainLight = new THREE.DirectionalLight(0xffffff, 3);
mainLight.position.set(5, 9, 6);
mainLight.castShadow = true;
scene.add(mainLight);

const blueLight = new THREE.PointLight(0x168cff, 25, 15);
blueLight.position.set(-5, 3, 0);
scene.add(blueLight);

// Garage floor
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({
    color: 0x172333,
    roughness: 0.35,
    metalness: 0.55
  })
);

floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// Display platform
const platform = new THREE.Mesh(
  new THREE.CylinderGeometry(3.2, 3.2, 0.2, 64),
  new THREE.MeshStandardMaterial({
    color: 0x243b51,
    metalness: 0.7,
    roughness: 0.3
  })
);

platform.position.y = 0.12;
platform.receiveShadow = true;
platform.castShadow = true;
scene.add(platform);

// Create a starter 3D car model
const car = new THREE.Group();
scene.add(car);

const whitePaint = new THREE.MeshStandardMaterial({
  color: 0xf1f3f5,
  metalness: 0.8,
  roughness: 0.22
});

const glass = new THREE.MeshStandardMaterial({
  color: 0x142c42,
  metalness: 0.6,
  roughness: 0.12
});

const black = new THREE.MeshStandardMaterial({
  color: 0x080b10,
  roughness: 0.75
});

function addBox(parent, size, position, material) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(...size),
    material
  );

  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);

  return mesh;
}

// Car body
addBox(car, [3.7, 0.65, 1.65], [0, 0.85, 0], whitePaint);

// Cabin
addBox(car, [2.05, 0.75, 1.4], [-0.15, 1.5, 0], glass);

// Front bonnet
addBox(car, [1.0, 0.18, 1.58], [1.25, 1.05, 0], whitePaint);

// Front grille
addBox(car, [0.08, 0.25, 0.65], [1.89, 0.78, 0], black);

// Headlights
const headlightMaterial = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  emissive: 0x9ccfff,
  emissiveIntensity: 2
});

addBox(car, [0.08, 0.18, 0.4], [1.9, 1.0, -0.57], headlightMaterial);
addBox(car, [0.08, 0.18, 0.4], [1.9, 1.0, 0.57], headlightMaterial);

// Wheels
const wheels = [];

for (const x of [-1.15, 1.15]) {
  for (const z of [-0.88, 0.88]) {
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.43, 0.43, 0.24, 32),
      black
    );

    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(x, 0.55, z);
    wheel.castShadow = true;
    car.add(wheel);
    wheels.push(wheel);

    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.23, 0.23, 0.25, 24),
      new THREE.MeshStandardMaterial({
        color: 0xb8c3ce,
        metalness: 0.9,
        roughness: 0.2
      })
    );

    rim.rotation.x = Math.PI / 2;
    rim.position.copy(wheel.position);
    car.add(rim);
  }
}

// Garage decoration
for (let i = 0; i < 4; i++) {
  const strip = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.03, 12),
    new THREE.MeshBasicMaterial({ color: 0x168cff })
  );

  strip.position.set(-8 + i * 5, 0.03, -5);
  scene.add(strip);
}

// Animation
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const elapsed = clock.getElapsedTime();

  platform.rotation.y = elapsed * 0.08;

  controls.update();
  renderer.render(scene, camera);
}

animate();

// Responsive display
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
