import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

export interface Scroll3DSceneProps {
  /** Normalized scroll progress from 0 to 1, mutated by GSAP ScrollTrigger */
  progressRef: React.MutableRefObject<number>;
  /** Reduced particle count & DPR for mobile/tablet devices */
  isCompact: boolean;
  /** Respect prefers-reduced-motion */
  reducedMotion: boolean;
}

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aPos1;
  attribute vec3 aPos2;
  attribute vec3 aPos3;
  attribute vec3 aPos4;
  attribute float aScale;
  attribute float aColorMix;

  uniform float uProgress;
  uniform float uTime;
  uniform float uPixelRatio;

  varying float vColorMix;
  varying float vDepth;

  vec3 getMorphedPosition(float t) {
    // 4 stages across [0..1]:
    // 0.00 - 0.33: Stage 1 -> Stage 2
    // 0.33 - 0.66: Stage 2 -> Stage 3
    // 0.66 - 1.00: Stage 3 -> Stage 4
    if (t < 0.3333) {
      float local = smoothstep(0.0, 0.3333, t);
      return mix(aPos1, aPos2, local);
    } else if (t < 0.6666) {
      float local = smoothstep(0.3333, 0.6666, t);
      return mix(aPos2, aPos3, local);
    } else {
      float local = smoothstep(0.6666, 1.0, t);
      return mix(aPos3, aPos4, local);
    }
  }

  void main() {
    vColorMix = aColorMix;

    vec3 morphed = getMorphedPosition(clamp(uProgress, 0.0, 1.0));

    // Subtle organic wave displacement driven by scroll & tiny ambient drift
    float wavePhase = morphed.x * 0.65 + morphed.z * 0.65 + uProgress * 6.2831 + uTime * 0.35;
    morphed.y += sin(wavePhase) * 0.045 * aScale;

    vec4 mvPosition = modelViewMatrix * vec4(morphed, 1.0);
    vDepth = clamp(-mvPosition.z / 18.0, 0.0, 1.0);

    float size = (20.0 + 18.0 * aScale) * uPixelRatio;
    gl_PointSize = clamp(size / max(-mvPosition.z, 1.2), 1.5, 22.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorSun;
  uniform vec3 uColorGold;
  uniform vec3 uColorAmber;
  uniform float uProgress;

  varying float vColorMix;
  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Soft glowing radial falloff
    float core = smoothstep(0.5, 0.05, dist);
    float halo = pow(1.0 - dist * 2.0, 2.2) * 0.55;
    float alpha = clamp(core + halo, 0.0, 1.0);

    // Warm Promotion Hub palette: sun-soft -> gold -> amber
    vec3 baseColor = mix(uColorSun, uColorGold, vColorMix);
    baseColor = mix(baseColor, uColorAmber, smoothstep(0.2, 0.95, uProgress) * 0.45 * (1.0 - vColorMix));

    // Subtle depth fade for cinematic atmosphere
    float depthAlpha = mix(0.95, 0.32, vDepth);
    gl_FragColor = vec4(baseColor * 1.15, alpha * depthAlpha);
  }
`;

/**
 * Generates deterministic 3D coordinates for all 4 scroll stages:
 * 1. Topographic Strategy Landscape (Plan)
 * 2. Cinematic Vortex / Studio Lens Helix (Create)
 * 3. Broadcast Constellation Sphere & Rings (Publish)
 * 4. Ascending Growth Peaks (Measure)
 */
function buildParticleAttributes(count: number) {
  const pos1 = new Float32Array(count * 3);
  const pos2 = new Float32Array(count * 3);
  const pos3 = new Float32Array(count * 3);
  const pos4 = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const colorMix = new Float32Array(count);

  const gridSide = Math.ceil(Math.sqrt(count));
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const norm = i / count;

    // Deterministic pseudo-randoms
    const r1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const rand1 = r1 - Math.floor(r1);
    const r2 = Math.sin(i * 93.9898 + 19.133) * 24634.6345;
    const rand2 = r2 - Math.floor(r2);

    scales[i] = 0.45 + rand1 * 0.95;
    colorMix[i] = rand2;

    // Stage 1: Topographic Strategy Landscape (undulating terrain grid)
    const gx = (i % gridSide) / gridSide - 0.5;
    const gz = Math.floor(i / gridSide) / gridSide - 0.5;
    const tx = gx * 11.5 + (rand1 - 0.5) * 0.14;
    const tz = gz * 11.5 + (rand2 - 0.5) * 0.14;
    const ty =
      Math.sin(tx * 0.75) * Math.cos(tz * 0.75) * 0.95 +
      Math.sin((tx + tz) * 0.45) * 0.45 -
      0.55;
    pos1[i3] = tx;
    pos1[i3 + 1] = ty;
    pos1[i3 + 2] = tz;

    // Stage 2: Cinematic Vortex / Studio Aperture Torus-Helix
    const angle = norm * Math.PI * 18;
    const majorR = 2.65 + Math.sin(norm * Math.PI * 6) * 0.35;
    const minorR = 0.65 + rand1 * 0.55;
    const tubeAngle = norm * Math.PI * 42 + rand2 * 0.8;
    pos2[i3] = (majorR + minorR * Math.cos(tubeAngle)) * Math.cos(angle);
    pos2[i3 + 1] = minorR * Math.sin(tubeAngle) + Math.sin(angle * 0.5) * 0.65;
    pos2[i3 + 2] = (majorR + minorR * Math.cos(tubeAngle)) * Math.sin(angle);

    // Stage 3: Broadcast Constellation (Fibonacci Sphere + Orbital Signal Rings)
    if (i < count * 0.72) {
      const subNorm = i / (count * 0.72);
      const y = 1 - subNorm * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const sphereR = 2.45 + (rand1 - 0.5) * 0.18;
      pos3[i3] = Math.cos(theta) * radiusAtY * sphereR;
      pos3[i3 + 1] = y * sphereR;
      pos3[i3 + 2] = Math.sin(theta) * radiusAtY * sphereR;
    } else {
      const ringIdx = i % 2;
      const ringAngle = norm * Math.PI * 24 + rand2 * 0.4;
      const ringR = (ringIdx === 0 ? 3.55 : 4.35) + (rand1 - 0.5) * 0.25;
      const tilt = ringIdx === 0 ? 0.38 : -0.45;
      const rx = Math.cos(ringAngle) * ringR;
      const rz = Math.sin(ringAngle) * ringR;
      pos3[i3] = rx;
      pos3[i3 + 1] = rz * Math.sin(tilt);
      pos3[i3 + 2] = rz * Math.cos(tilt);
    }

    // Stage 4: Ascending Growth Peaks (Harmonic 3D data wave rising left-to-right)
    const px = gx * 10.0 + (rand1 - 0.5) * 0.12;
    const pz = gz * 7.5 + (rand2 - 0.5) * 0.12;
    const growthSlope = (gx + 0.5) * 2.5 - 1.15;
    const harmonic = Math.exp(-pz * pz * 0.18) * (Math.cos(px * 1.1) * 0.45 + 0.65);
    const py = growthSlope * harmonic - 0.35;
    pos4[i3] = px;
    pos4[i3 + 1] = py;
    pos4[i3 + 2] = pz;
  }

  return { pos1, pos2, pos3, pos4, scales, colorMix };
}

function MorphingParticles({
  progressRef,
  count,
  reducedMotion,
}: {
  progressRef: React.MutableRefObject<number>;
  count: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const attrs = buildParticleAttributes(count);
    const geo = new THREE.BufferGeometry();
    // Base position attribute (required by Three.js bounding/frustum)
    geo.setAttribute("position", new THREE.BufferAttribute(attrs.pos1, 3));
    geo.setAttribute("aPos1", new THREE.BufferAttribute(attrs.pos1, 3));
    geo.setAttribute("aPos2", new THREE.BufferAttribute(attrs.pos2, 3));
    geo.setAttribute("aPos3", new THREE.BufferAttribute(attrs.pos3, 3));
    geo.setAttribute("aPos4", new THREE.BufferAttribute(attrs.pos4, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(attrs.scales, 1));
    geo.setAttribute("aColorMix", new THREE.BufferAttribute(attrs.colorMix, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1 },
        uColorSun: { value: new THREE.Color("#fde047") },
        uColorGold: { value: new THREE.Color("#f5b82e") },
        uColorAmber: { value: new THREE.Color("#d97706") },
      },
    });

    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    const p = progressRef.current;
    material.uniforms.uProgress.value = THREE.MathUtils.lerp(
      material.uniforms.uProgress.value,
      p,
      0.14,
    );
    if (!reducedMotion) {
      material.uniforms.uTime.value += Math.min(delta, 0.05);
    }
    if (pointsRef.current) {
      // Scroll-synchronized rotation
      pointsRef.current.rotation.y = p * Math.PI * 0.85;
      pointsRef.current.rotation.x = Math.sin(p * Math.PI) * 0.14;
    }
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}

/**
 * Sculptural metallic/obsidian centerpiece + orbital ring that casts shadows,
 * catches reflections, and transforms with scroll progress.
 */
function SculpturalCore({
  progressRef,
  reducedMotion,
}: {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const p = progressRef.current;
    const dt = reducedMotion ? 0 : Math.min(delta, 0.05);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        p * Math.PI * 2.2,
        0.1,
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        Math.sin(p * Math.PI * 2) * 0.35,
        0.1,
      );
      const targetScale = 0.88 + Math.sin(p * Math.PI) * 0.28;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.1),
      );
    }

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.x += dt * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI * 0.35 + p * Math.PI * 1.2;
      ringRef.current.rotation.y = p * Math.PI * 1.5;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.1, 0]}>
      {/* Dark obsidian faceted core with warm metallic sheen */}
      <mesh ref={coreRef} castShadow receiveShadow>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial
          color="#1f1d1b"
          metalness={0.82}
          roughness={0.22}
          emissive="#b45309"
          emissiveIntensity={0.14}
        />
      </mesh>

      {/* Brushed-gold orbital ring */}
      <mesh ref={ringRef} castShadow>
        <torusGeometry args={[1.65, 0.035, 24, 96]} />
        <meshStandardMaterial
          color="#facc15"
          metalness={0.92}
          roughness={0.16}
          emissive="#f59e0b"
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  );
}

/**
 * Animates camera position, lookAt target, and FOV directly from scroll progress.
 */
function ScrollCameraRig({
  progressRef,
  isCompact,
}: {
  progressRef: React.MutableRefObject<number>;
  isCompact: boolean;
}) {
  const { camera } = useThree();
  const targetVec = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const desiredPos = useMemo(() => new THREE.Vector3(0, 2.2, 8.2), []);
  const desiredLook = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame(() => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const zScale = isCompact ? 1.22 : 1.0;

    // Smooth cinematic camera keyframes across 4 stages
    if (p < 0.3333) {
      const t = THREE.MathUtils.smoothstep(p, 0, 0.3333);
      desiredPos.set(
        THREE.MathUtils.lerp(0.0, 2.8, t),
        THREE.MathUtils.lerp(2.4, 0.85, t),
        THREE.MathUtils.lerp(8.4 * zScale, 6.2 * zScale, t),
      );
      desiredLook.set(THREE.MathUtils.lerp(0, -0.4, t), 0.0, 0);
    } else if (p < 0.6666) {
      const t = THREE.MathUtils.smoothstep(p, 0.3333, 0.6666);
      desiredPos.set(
        THREE.MathUtils.lerp(2.8, -2.5, t),
        THREE.MathUtils.lerp(0.85, 1.45, t),
        THREE.MathUtils.lerp(6.2 * zScale, 7.6 * zScale, t),
      );
      desiredLook.set(THREE.MathUtils.lerp(-0.4, 0.35, t), 0.1, 0);
    } else {
      const t = THREE.MathUtils.smoothstep(p, 0.6666, 1.0);
      desiredPos.set(
        THREE.MathUtils.lerp(-2.5, 0.6, t),
        THREE.MathUtils.lerp(1.45, 2.1, t),
        THREE.MathUtils.lerp(7.6 * zScale, 6.9 * zScale, t),
      );
      desiredLook.set(THREE.MathUtils.lerp(0.35, 0.0, t), 0.15, 0);
    }

    camera.position.lerp(desiredPos, 0.1);
    targetVec.lerp(desiredLook, 0.1);
    camera.lookAt(targetVec);

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = 46 - Math.sin(p * Math.PI) * 6;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.08);
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}

export function Scroll3DScene({ progressRef, isCompact, reducedMotion }: Scroll3DSceneProps) {
  const particleCount = isCompact ? 2000 : 5200;

  return (
    <Canvas
      shadows
      dpr={isCompact ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 2.4, isCompact ? 10.2 : 8.4], fov: 46, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: true,
      }}
      className="h-full w-full"
    >
      <color attach="background" args={["#181615"]} />
      <fog attach="fog" args={["#181615", 8, 22]} />

      {/* Cinematic warm studio lighting */}
      <ambientLight intensity={0.35} color="#fef3c7" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={2.2}
        color="#fde047"
        castShadow
        shadow-mapSize-width={isCompact ? 512 : 1024}
        shadow-mapSize-height={isCompact ? 512 : 1024}
      />
      <pointLight position={[-5, 2, -4]} intensity={18} color="#f59e0b" distance={18} />
      <pointLight position={[4, -2, 4]} intensity={10} color="#fef08a" distance={15} />

      <Environment preset="city" environmentIntensity={0.45} />

      <ScrollCameraRig progressRef={progressRef} isCompact={isCompact} />
      <MorphingParticles
        progressRef={progressRef}
        count={particleCount}
        reducedMotion={reducedMotion}
      />
      <SculpturalCore progressRef={progressRef} reducedMotion={reducedMotion} />

      <ContactShadows
        position={[0, -2.35, 0]}
        opacity={0.45}
        scale={12}
        blur={2.4}
        far={5}
        color="#000000"
      />
    </Canvas>
  );
}
