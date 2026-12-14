"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface CarExperience3DProps {
  currentStage: number; // 0: Hero, 1: Design, 2: Performance, 3: Tech, 4: Interior, 5: Specs
  scrollProgress: number;
}

export default function CarExperience3D({ currentStage, scrollProgress }: CarExperience3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const carGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const lightsRef = useRef<{
    blueLight: THREE.PointLight;
    redLight: THREE.PointLight;
    spotLight: THREE.SpotLight;
    ambient: THREE.AmbientLight;
  } | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const glowRingsRef = useRef<THREE.Mesh[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // SCENE SETUP
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.035);
    sceneRef.current = scene;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // CAMERA
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 7.5);
    cameraRef.current = camera;

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;

    containerRef.current.appendChild(renderer.domElement);

    // LIGHTING
    const ambientLight = new THREE.AmbientLight(0x0a1128, 1.5);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x0066ff, 8, 20);
    blueLight.position.set(-4, 3, 3);
    scene.add(blueLight);

    const redLight = new THREE.PointLight(0xe60023, 4, 15);
    redLight.position.set(4, -1, -3);
    scene.add(redLight);

    const spotLight = new THREE.SpotLight(0xffffff, 12, 25, Math.PI / 4, 0.5, 1);
    spotLight.position.set(0, 8, 4);
    spotLight.target.position.set(0, 0, 0);
    scene.add(spotLight);
    scene.add(spotLight.target);

    lightsRef.current = { blueLight, redLight, spotLight, ambient: ambientLight };

    // CAR GROUP & REAL BMW GLB MODEL
    const carGroup = new THREE.Group();
    carGroupRef.current = carGroup;
    scene.add(carGroup);

    // Load Real BMW GLB Model (BMW M4 Competition Package)
    const loader = new GLTFLoader();
    loader.load(
      "/bmw.glb",
      (gltf) => {
        const model = gltf.scene;

        // Auto-center and normalize size
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const maxDim = Math.max(size.x, size.y, size.z);
        const targetSize = 5.2; // 5.2 units in Three.js world
        const scale = targetSize / maxDim;
        model.scale.setScalar(scale);

        // Center on floor
        model.position.x = -center.x * scale;
        model.position.y = -box.min.y * scale;
        model.position.z = -center.z * scale;

        // Enhance realistic metallic automotive reflections
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            const mesh = child as THREE.Mesh;
            if (mesh.material && (mesh.material as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              mat.metalness = Math.max(mat.metalness || 0.85, 0.8);
              mat.roughness = Math.min(mat.roughness || 0.2, 0.25);
            }
          }
        });

        carGroup.add(model);
      },
      undefined,
      (error) => {
        console.error("Error loading BMW GLB:", error);
      }
    );

    // FLOATING DIGITAL LIGHT RINGS AROUND THE CAR
    const ringGeo = new THREE.RingGeometry(3.2, 3.24, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x0066ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.3,
    });
    
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.05 + i * 0.4;
      scene.add(ring);
      glowRingsRef.current.push(ring);
    }

    // REFLECTIVE STUDIO FLOOR GRID
    const gridHelper = new THREE.GridHelper(40, 40, 0x0066ff, 0x111b2b);
    gridHelper.position.y = 0;
    scene.add(gridHelper);

    // KINETIC LUXURY AMBIENT PARTICLES
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 20;
      positions[i + 1] = Math.random() * 6;
      positions[i + 2] = (Math.random() - 0.5) * 20;

      // Subtle blend of BMW Electric Blue and Diamond White
      if (Math.random() > 0.3) {
        colors[i] = 0.0;
        colors[i + 1] = 0.4;
        colors[i + 2] = 1.0;
      } else {
        colors[i] = 0.9;
        colors[i + 1] = 0.95;
        colors[i + 2] = 1.0;
      }
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    particlesRef.current = particles;

    // ANIMATION LOOP
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Subtle idle breathing motion
      if (carGroupRef.current) {
        carGroupRef.current.position.y = Math.sin(elapsedTime * 0.8) * 0.04;
      }

      // Rotate particle dust
      if (particlesRef.current) {
        particlesRef.current.rotation.y = elapsedTime * 0.03;
      }

      // Pulse floor halo rings
      glowRingsRef.current.forEach((ring, idx) => {
        ring.scale.setScalar(1 + Math.sin(elapsedTime * 1.5 + idx * 0.8) * 0.04);
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // RESIZE HANDLER
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.domElement.remove();
        rendererRef.current.dispose();
      }
    };
  }, []);

  // UPDATE CAMERA & LIGHTS ACCORDING TO SCROLL & STAGES
  useEffect(() => {
    if (!carGroupRef.current || !cameraRef.current || !lightsRef.current) return;

    const car = carGroupRef.current;
    const camera = cameraRef.current;
    const { blueLight, redLight } = lightsRef.current;

    // Target transforms per scrollytelling stage
    // Stage 0: Hero (Front 3/4 cinematic angle)
    // Stage 1: Design (Side profile aesthetic sweep)
    // Stage 2: Performance (Rear aggressive stance, red M flare)
    // Stage 3: Technology (Top angled cockpit focus)
    // Stage 4: Interior (Deep passenger perspective)
    // Stage 5: Specs (Dramatic low angle stance)

    let targetCarRotY = 0;
    let targetCamPos = { x: 0, y: 1.8, z: 7.5 };
    let targetBlueIntensity = 8;
    let targetRedIntensity = 4;

    switch (currentStage) {
      case 0: // Hero (Front 3/4 beauty view)
        targetCarRotY = 1.12;
        targetCamPos = { x: 0, y: 1.45, z: 6.4 };
        targetBlueIntensity = 8;
        targetRedIntensity = 3;
        break;
      case 1: // Design (Side profile view)
        targetCarRotY = Math.PI * 0.5 + 0.45;
        targetCamPos = { x: 0, y: 1.3, z: 6.8 };
        targetBlueIntensity = 10;
        targetRedIntensity = 2;
        break;
      case 2: // Performance (Rear diffuser & quad exhausts)
        targetCarRotY = 3.8;
        targetCamPos = { x: 1.5, y: 1.2, z: 6.4 };
        targetBlueIntensity = 4;
        targetRedIntensity = 12; // M Performance Red Flare
        break;
      case 3: // Technology (Cockpit & front hood channels)
        targetCarRotY = 1.6;
        targetCamPos = { x: -1.2, y: 2.2, z: 5.5 };
        targetBlueIntensity = 12;
        targetRedIntensity = 3;
        break;
      case 4: // Interior (Passenger side perspective)
        targetCarRotY = 0.8;
        targetCamPos = { x: 0.8, y: 1.8, z: 5.8 };
        targetBlueIntensity = 6;
        targetRedIntensity = 5;
        break;
      case 5: // Specs / Stance
      default:
        targetCarRotY = 1.12;
        targetCamPos = { x: -1.6, y: 1.1, z: 6.2 };
        targetBlueIntensity = 9;
        targetRedIntensity = 6;
        break;
    }

    // Add scroll micro-rotation for continuous organic responsiveness
    const dynamicRotationY = targetCarRotY + (scrollProgress % 0.2) * Math.PI;

    // Smoothly apply transforms
    car.rotation.y = THREE.MathUtils.lerp(car.rotation.y, dynamicRotationY, 0.15);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamPos.x, 0.1);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamPos.y, 0.1);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamPos.z, 0.1);
    camera.lookAt(0, 0.5, 0);

    blueLight.intensity = THREE.MathUtils.lerp(blueLight.intensity, targetBlueIntensity, 0.1);
    redLight.intensity = THREE.MathUtils.lerp(redLight.intensity, targetRedIntensity, 0.1);
  }, [currentStage, scrollProgress]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
        opacity: currentStage <= 5 ? 1 : 0.2,
        transition: "opacity 0.8s ease-out",
      }}
    />
  );
}
