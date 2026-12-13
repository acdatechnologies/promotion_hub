import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export interface Scroll3DSceneProps {
  /** Normalized scroll progress from 0 to 1, mutated by GSAP ScrollTrigger */
  progressRef: React.MutableRefObject<number>;
  /** Reduced particle count & DPR for mobile/tablet devices */
  isCompact: boolean;
  /** Respect prefers-reduced-motion */
  reducedMotion: boolean;
}

const HORSE_MODEL_PATH = "/models/horse.glb";

const DUST_VERTEX_SHADER = /* glsl */ `
  attribute float aScale;
  attribute float aSeed;

  uniform float uProgress;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uHorsePos;

  varying float vAlpha;
  varying float vSeed;

  void main() {
    vSeed = aSeed;

    // Dust trails behind the horse (negative Z relative to horse) and drifts upward
    float trailOffset = mod(aSeed * 14.0 + uTime * 3.8 + uProgress * 18.0, 14.0);
    vec3 pos = position;

    // Concentrate dust wake behind the galloping horse
    pos.x = pos.x * (0.45 + trailOffset * 0.16) + sin(uTime * 1.6 + aSeed * 12.0) * 0.25;
    pos.y = max(0.04, abs(pos.y) * 0.55 + trailOffset * 0.13 + sin(uTime * 2.2 + aSeed * 8.0) * 0.08);
    pos.z = uHorsePos.z - 1.1 - trailOffset;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

    // Fade in near hooves, fade out as trail disperses
    float trailFade = smoothstep(0.0, 1.2, trailOffset) * (1.0 - smoothstep(5.5, 14.0, trailOffset));
    float distFade = 1.0 - smoothstep(14.0, 38.0, -mvPosition.z);
    vAlpha = trailFade * distFade * (0.38 + 0.45 * uProgress);

    float size = (16.0 + 22.0 * aScale) * uPixelRatio;
    gl_PointSize = clamp(size / max(-mvPosition.z, 1.0), 1.5, 26.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const DUST_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorWarm;
  uniform vec3 uColorAmber;

  varying float vAlpha;
  varying float vSeed;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    float soft = pow(1.0 - dist * 2.0, 2.0);
    vec3 col = mix(uColorWarm, uColorAmber, vSeed);
    gl_FragColor = vec4(col, soft * vAlpha);
  }
`;

// Promotion Hub theme palette for the 3D Angel Horse
const COLOR_INK = new THREE.Color("#1c1917");
const COLOR_AMBER = new THREE.Color("#d99b00");
const COLOR_SUN = new THREE.Color("#fce000");
const COLOR_IVORY = new THREE.Color("#fff8d6");

/**
 * Builds a low-poly faceted angel wing using layered feather blades in
 * Promotion Hub's sun-yellow, golden-amber, and ivory-cream palette.
 */
function AngelWing({
  side,
  wingRef,
}: {
  side: 1 | -1;
  wingRef: React.RefObject<THREE.Group | null>;
}) {
  // 7 primary outer feathers + 5 secondary inner feathers fanned outward
  const primaryFeathers = [
    { len: 112, width: 15, x: 24, y: 18, z: -4, rz: 0.58, ry: -0.18, color: "#fff8d6" },
    { len: 106, width: 14.5, x: 34, y: 12, z: -10, rz: 0.42, ry: -0.15, color: "#fff8d6" },
    { len: 96, width: 14, x: 42, y: 5, z: -15, rz: 0.26, ry: -0.12, color: "#fce000" },
    { len: 84, width: 13.5, x: 48, y: -2, z: -20, rz: 0.1, ry: -0.09, color: "#fce000" },
    { len: 72, width: 13, x: 50, y: -9, z: -24, rz: -0.06, ry: -0.06, color: "#f5b700" },
    { len: 60, width: 12, x: 48, y: -15, z: -28, rz: -0.22, ry: -0.04, color: "#f5b700" },
    { len: 48, width: 11, x: 42, y: -20, z: -31, rz: -0.38, ry: -0.02, color: "#d99b00" },
  ];

  const covertFeathers = [
    { len: 56, width: 13, x: 18, y: 12, z: 0, rz: 0.46, color: "#fce000" },
    { len: 52, width: 12.5, x: 26, y: 6, z: -5, rz: 0.28, color: "#fce000" },
    { len: 46, width: 12, x: 32, y: 0, z: -10, rz: 0.1, color: "#f5b700" },
    { len: 40, width: 11.5, x: 34, y: -6, z: -14, rz: -0.08, color: "#d99b00" },
  ];

  return (
    <group
      ref={wingRef}
      position={[side * 16, 124, 10]}
      rotation={[0.18, side * -0.28, side * 0.16]}
    >
      {/* Shoulder wing bone / crest */}
      <mesh position={[side * 18, 8, -2]} rotation={[0, 0, side * 0.35]} castShadow>
        <coneGeometry args={[10, 44, 5]} />
        <meshStandardMaterial
          color="#fce000"
          emissive="#fce000"
          emissiveIntensity={0.1}
          metalness={0.2}
          roughness={0.35}
          flatShading
        />
      </mesh>

      {/* Primary outer feathers */}
      {primaryFeathers.map((f, idx) => (
        <mesh
          key={`p-${idx}`}
          position={[side * f.x, f.y, f.z]}
          rotation={[0, side * f.ry, side * (f.rz - Math.PI / 2)]}
          castShadow
        >
          <coneGeometry args={[f.width * 0.55, f.len, 4]} />
          <meshStandardMaterial
            color={f.color}
            emissive="#fce000"
            emissiveIntensity={0.12}
            metalness={0.22}
            roughness={0.32}
            flatShading
          />
        </mesh>
      ))}

      {/* Secondary inner covert feathers */}
      {covertFeathers.map((f, idx) => (
        <mesh
          key={`c-${idx}`}
          position={[side * f.x, f.y, f.z + 4]}
          rotation={[0, 0, side * (f.rz - Math.PI / 2)]}
          castShadow
        >
          <coneGeometry args={[f.width * 0.55, f.len, 4]} />
          <meshStandardMaterial
            color={f.color}
            emissive="#f5b700"
            emissiveIntensity={0.08}
            metalness={0.2}
            roughness={0.38}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}

function GallopingHorse({
  progressRef,
  reducedMotion,
  horsePosRef,
}: {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  horsePosRef: React.MutableRefObject<THREE.Vector3>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(HORSE_MODEL_PATH);
  const { actions, names } = useAnimations(animations, groupRef);

  // Clone scene once so multiple mounts/hot-reloads never mutate shared cache
  const horseScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    horseScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;

        const geo = child.geometry.clone();
        const colorAttr = geo.attributes?.color;
        const hasVertexColors = Boolean(colorAttr);

        if (colorAttr) {
          const tmp = new THREE.Color();
          for (let i = 0; i < colorAttr.count; i++) {
            const r = colorAttr.getX(i);
            const g = colorAttr.getY(i);
            const b = colorAttr.getZ(i);
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;

            if (lum < 0.2) {
              // Dark hooves, eyes & nostrils -> deep charcoal ink
              tmp.copy(COLOR_INK);
            } else if (lum > 0.54) {
              // Light face blaze & highlights -> warm ivory gold
              tmp.copy(COLOR_IVORY);
            } else {
              // Body facets -> Promotion Hub sun yellow & golden amber
              const t = THREE.MathUtils.clamp((lum - 0.2) / 0.34, 0, 1);
              tmp.copy(COLOR_AMBER).lerp(COLOR_SUN, t);
            }
            colorAttr.setXYZ(i, tmp.r, tmp.g, tmp.b);
          }
          colorAttr.needsUpdate = true;
        }

        child.geometry = geo;
        const mat = new THREE.MeshStandardMaterial({
          color: hasVertexColors ? "#ffffff" : "#fce000",
          vertexColors: hasVertexColors,
          emissive: new THREE.Color("#fce000"),
          emissiveIntensity: 0.07,
          metalness: 0.22,
          roughness: 0.36,
          envMapIntensity: 1.2,
          flatShading: true,
        });
        child.material = mat;
      }
    });

    return () => {
      horseScene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          if (child.material instanceof THREE.Material) {
            child.material.dispose();
          }
        }
      });
    };
  }, [horseScene]);

  useEffect(() => {
    const clipName = names[0];
    const action = clipName ? actions[clipName] : undefined;
    if (!action) return;

    action.reset().fadeIn(0.25).play();
    action.timeScale = reducedMotion ? 0 : 1.15;

    return () => {
      action.fadeOut(0.2);
    };
  }, [actions, names, reducedMotion]);

  useFrame((state) => {
    if (!groupRef.current) return;

    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);

    // Horse starts far away in the background (z = -34) and charges directly toward the camera (z = 2.4)
    const targetZ = THREE.MathUtils.lerp(-34, 2.4, Math.pow(p, 0.92));
    // Slight natural lateral arc so the approach feels organic, ending dead-center in front of viewer
    const targetX = Math.sin(p * Math.PI) * -0.45;
    // Scale increases naturally as the horse approaches (raw Horse.glb height ~183 units)
    const targetScale = THREE.MathUtils.lerp(0.0058, 0.0142, p);

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.1);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.1);
    groupRef.current.position.y = reducedMotion
      ? 0
      : Math.abs(Math.sin(state.clock.elapsedTime * 5.2)) * 0.045;

    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.1),
    );

    // Subtle body yaw toward camera
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      Math.sin(p * Math.PI) * 0.08,
      0.08,
    );

    // Gentle angel-wing flap synchronized with the gallop
    if (!reducedMotion) {
      const flap = Math.sin(state.clock.elapsedTime * 5.2) * 0.22;
      if (leftWingRef.current) leftWingRef.current.rotation.z = 0.16 + flap;
      if (rightWingRef.current) rightWingRef.current.rotation.z = -0.16 - flap;
    }

    // Update shared position for dust wake
    horsePosRef.current.copy(groupRef.current.position);
  });

  return (
    <group ref={groupRef} position={[0, 0, -34]} scale={0.0058}>
      <primitive object={horseScene} />
      <AngelWing side={1} wingRef={leftWingRef} />
      <AngelWing side={-1} wingRef={rightWingRef} />
    </group>
  );
}

function DustParticles({
  progressRef,
  horsePosRef,
  count,
  reducedMotion,
}: {
  progressRef: React.MutableRefObject<number>;
  horsePosRef: React.MutableRefObject<THREE.Vector3>;
  count: number;
  reducedMotion: boolean;
}) {
  const { geometry, material, uniforms } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const rand1 = r1 - Math.floor(r1);
      const r2 = Math.sin(i * 93.9898 + 19.133) * 24634.6345;
      const rand2 = r2 - Math.floor(r2);
      const r3 = Math.sin(i * 45.164 + 63.726) * 19283.4712;
      const rand3 = r3 - Math.floor(r3);

      positions[i3] = (rand1 - 0.5) * 2.4;
      positions[i3 + 1] = rand2 * 0.9;
      positions[i3 + 2] = (rand3 - 0.5) * 2.0;

      scales[i] = 0.4 + rand1 * 0.9;
      seeds[i] = rand2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

    const shaderUniforms = {
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: {
        value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1,
      },
      uHorsePos: { value: new THREE.Vector3(0, 0, -34) },
      uColorWarm: { value: new THREE.Color("#fce000") },
      uColorAmber: { value: new THREE.Color("#f59e0b") },
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader: DUST_VERTEX_SHADER,
      fragmentShader: DUST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: shaderUniforms,
    });

    return { geometry: geo, material: mat, uniforms: shaderUniforms };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    uniforms.uProgress.value = THREE.MathUtils.lerp(
      uniforms.uProgress.value,
      progressRef.current,
      0.12,
    );
    uniforms.uHorsePos.value.copy(horsePosRef.current);
    if (!reducedMotion) {
      uniforms.uTime.value += Math.min(delta, 0.05);
    }
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

/**
 * Subtle ground plane with warm obsidian sheen so shadows and horizon depth read clearly.
 */
function GroundPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -12]} receiveShadow>
      <planeGeometry args={[80, 90]} />
      <meshStandardMaterial color="#171412" metalness={0.25} roughness={0.85} />
    </mesh>
  );
}

/**
 * Scroll-synchronized camera rig:
 * Starts wide on the horizon, sweeps subtly as the horse charges, and finishes
 * in a dramatic close-up perspective as the horse nears the viewer.
 */
function ScrollCameraRig({
  progressRef,
  horsePosRef,
  isCompact,
}: {
  progressRef: React.MutableRefObject<number>;
  horsePosRef: React.MutableRefObject<THREE.Vector3>;
  isCompact: boolean;
}) {
  const { camera } = useThree();
  const desiredPos = useMemo(() => new THREE.Vector3(0, 1.4, 8.6), []);
  const desiredLook = useMemo(() => new THREE.Vector3(0, 0.8, -12), []);
  const currentLook = useMemo(() => new THREE.Vector3(0, 0.8, -12), []);

  useFrame(() => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const zOffset = isCompact ? 1.85 : 0;

    // Camera moves closer & slightly lower as the horse approaches
    const camX = Math.sin(p * Math.PI * 1.25) * (isCompact ? 0.45 : 1.15);
    const camY = THREE.MathUtils.lerp(isCompact ? 1.75 : 1.55, isCompact ? 1.25 : 1.15, p);
    const camZ = THREE.MathUtils.lerp(8.8 + zOffset, 5.7 + zOffset, p);

    desiredPos.set(camX, camY, camZ);
    camera.position.lerp(desiredPos, 0.09);

    // On portrait mobile, look slightly lower so the horse sits in the upper-center above text
    const lookY = THREE.MathUtils.lerp(isCompact ? 0.45 : 0.75, isCompact ? 0.95 : 1.35, p);
    desiredLook.set(horsePosRef.current.x * 0.6, lookY, horsePosRef.current.z + 0.5);
    currentLook.lerp(desiredLook, 0.1);
    camera.lookAt(currentLook);

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = THREE.MathUtils.lerp(isCompact ? 58 : 52, isCompact ? 46 : 39, p);
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.08);
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}

export function Scroll3DScene({ progressRef, isCompact, reducedMotion }: Scroll3DSceneProps) {
  const horsePosRef = useRef(new THREE.Vector3(0, 0, -34));
  const dustCount = isCompact ? 650 : 1600;

  return (
    <Canvas
      shadows
      dpr={isCompact ? [1, 1.5] : [1, 2]}
      camera={{
        position: [0, isCompact ? 1.75 : 1.55, isCompact ? 10.65 : 8.8],
        fov: isCompact ? 58 : 52,
        near: 0.1,
        far: 80,
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: true,
      }}
      className="h-full w-full"
    >
      <color attach="background" args={["#141210"]} />
      <fog attach="fog" args={["#141210", 9, 42]} />

      {/* Cinematic warm rim & key lighting */}
      <ambientLight intensity={0.4} color="#fef3c7" />
      <directionalLight
        position={[6, 10, 6]}
        intensity={2.6}
        color="#fde047"
        castShadow
        shadow-mapSize-width={isCompact ? 512 : 1024}
        shadow-mapSize-height={isCompact ? 512 : 1024}
        shadow-camera-near={1}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <spotLight
        position={[-6, 5, -14]}
        angle={0.5}
        penumbra={0.8}
        intensity={45}
        color="#f59e0b"
        distance={45}
      />
      <pointLight position={[3, 2, 4]} intensity={12} color="#fef08a" distance={18} />

      <Environment preset="sunset" environmentIntensity={0.5} />

      <ScrollCameraRig
        progressRef={progressRef}
        horsePosRef={horsePosRef}
        isCompact={isCompact}
      />

      <Suspense fallback={null}>
        <GallopingHorse
          progressRef={progressRef}
          reducedMotion={reducedMotion}
          horsePosRef={horsePosRef}
        />
      </Suspense>

      <DustParticles
        progressRef={progressRef}
        horsePosRef={horsePosRef}
        count={dustCount}
        reducedMotion={reducedMotion}
      />

      <GroundPlane />
      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.55}
        scale={22}
        blur={2.2}
        far={6}
        color="#000000"
      />
    </Canvas>
  );
}

useGLTF.preload(HORSE_MODEL_PATH);
