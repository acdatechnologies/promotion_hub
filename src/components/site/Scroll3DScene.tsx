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
const COLOR_AMBER = new THREE.Color("#e6a800");
const COLOR_SUN = new THREE.Color("#fce000");
const COLOR_IVORY = new THREE.Color("#fff9db");

/**
 * Creates a sculpted low-poly feather blade geometry (curved vane + tapered tip)
 * using ExtrudeGeometry so wings look like real feathered angel wings, not spikes.
 */
function createFeatherGeometry(length: number, width: number) {
  const shape = new THREE.Shape();
  const hw = width * 0.5;
  shape.moveTo(0, 0);
  shape.bezierCurveTo(hw * 0.9, -length * 0.18, hw, -length * 0.62, hw * 0.45, -length * 0.9);
  shape.quadraticCurveTo(0, -length * 1.03, -hw * 0.35, -length * 0.88);
  shape.bezierCurveTo(-hw * 0.85, -length * 0.58, -hw * 0.75, -length * 0.18, 0, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.6,
    bevelEnabled: true,
    bevelThickness: 0.7,
    bevelSize: 0.6,
    bevelSegments: 1,
    curveSegments: 4,
  });
  geo.center();
  // Shift pivot to the quill root (top of feather)
  geo.translate(0, -length * 0.45, 0);
  return geo;
}

function AngelWing({
  side,
  wingRef,
}: {
  side: 1 | -1;
  wingRef: React.RefObject<THREE.Group | null>;
}) {
  // Build shared sculpted feather geometries once
  const { primaryGeos, secondaryGeos, covertGeos, archGeo } = useMemo(() => {
    const pGeos = [108, 102, 94, 84, 74, 64, 54, 44].map((len, i) =>
      createFeatherGeometry(len, 16 - i * 0.6),
    );
    const sGeos = [66, 60, 54, 48, 42, 36].map((len, i) =>
      createFeatherGeometry(len, 14 - i * 0.5),
    );
    const cGeos = [38, 34, 30, 26, 22].map((len) => createFeatherGeometry(len, 12));

    // Smooth arched wing-bone spine sweeping up, out, and back
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(side * 22, 34, -8),
      new THREE.Vector3(side * 56, 52, -22),
      new THREE.Vector3(side * 92, 42, -36),
    ]);
    const spine = new THREE.TubeGeometry(curve, 10, 4.2, 5, false);

    return { primaryGeos: pGeos, secondaryGeos: sGeos, covertGeos: cGeos, archGeo: spine };
  }, [side]);

  useEffect(() => {
    return () => {
      primaryGeos.forEach((g) => g.dispose());
      secondaryGeos.forEach((g) => g.dispose());
      covertGeos.forEach((g) => g.dispose());
      archGeo.dispose();
    };
  }, [primaryGeos, secondaryGeos, covertGeos, archGeo]);

  // Feather anchor points following the arched wing spine, fanning gracefully down & back
  const primaries = [
    { x: 92, y: 42, z: -36, rx: 0.25, ry: side * -0.35, rz: side * 0.92, color: "#fff9db" },
    { x: 82, y: 45, z: -32, rx: 0.24, ry: side * -0.3, rz: side * 0.74, color: "#fff9db" },
    { x: 70, y: 48, z: -28, rx: 0.22, ry: side * -0.25, rz: side * 0.56, color: "#fef08a" },
    { x: 58, y: 50, z: -23, rx: 0.2, ry: side * -0.2, rz: side * 0.4, color: "#fce000" },
    { x: 46, y: 47, z: -18, rx: 0.18, ry: side * -0.16, rz: side * 0.26, color: "#fce000" },
    { x: 34, y: 41, z: -13, rx: 0.16, ry: side * -0.12, rz: side * 0.14, color: "#f5b700" },
    { x: 23, y: 32, z: -8, rx: 0.14, ry: side * -0.08, rz: side * 0.04, color: "#f5b700" },
    { x: 13, y: 20, z: -4, rx: 0.12, ry: side * -0.05, rz: side * -0.06, color: "#e6a800" },
  ];

  const secondaries = [
    { x: 74, y: 44, z: -25, rx: 0.2, ry: side * -0.24, rz: side * 0.64, color: "#fce000" },
    { x: 62, y: 47, z: -20, rx: 0.18, ry: side * -0.2, rz: side * 0.46, color: "#fce000" },
    { x: 49, y: 45, z: -15, rx: 0.16, ry: side * -0.15, rz: side * 0.3, color: "#f5b700" },
    { x: 37, y: 40, z: -10, rx: 0.14, ry: side * -0.1, rz: side * 0.16, color: "#f5b700" },
    { x: 25, y: 31, z: -6, rx: 0.12, ry: side * -0.06, rz: side * 0.05, color: "#e6a800" },
    { x: 14, y: 19, z: -2, rx: 0.1, ry: side * -0.04, rz: side * -0.05, color: "#e6a800" },
  ];

  const coverts = [
    { x: 52, y: 45, z: -12, rx: 0.15, ry: side * -0.16, rz: side * 0.36, color: "#fff9db" },
    { x: 41, y: 41, z: -8, rx: 0.14, ry: side * -0.12, rz: side * 0.22, color: "#fce000" },
    { x: 30, y: 35, z: -5, rx: 0.12, ry: side * -0.08, rz: side * 0.1, color: "#fce000" },
    { x: 20, y: 26, z: -2, rx: 0.1, ry: side * -0.05, rz: side * 0.0, color: "#f5b700" },
    { x: 10, y: 15, z: 0, rx: 0.08, ry: side * -0.02, rz: side * -0.08, color: "#f5b700" },
  ];

  return (
    <group
      ref={wingRef}
      position={[side * 14, 126, 8]}
      rotation={[0.08, side * -0.14, side * 0.08]}
    >
      {/* Arched wing spine */}
      <mesh geometry={archGeo} castShadow>
        <meshStandardMaterial
          color="#fce000"
          emissive="#fce000"
          emissiveIntensity={0.14}
          metalness={0.22}
          roughness={0.34}
          flatShading
        />
      </mesh>

      {/* Primary outer feathers */}
      {primaries.map((f, idx) => (
        <mesh
          key={`p-${idx}`}
          geometry={primaryGeos[idx]}
          position={[side * f.x, f.y, f.z]}
          rotation={[f.rx, f.ry, f.rz]}
          castShadow
        >
          <meshStandardMaterial
            color={f.color}
            emissive="#fce000"
            emissiveIntensity={0.14}
            metalness={0.18}
            roughness={0.36}
            flatShading
          />
        </mesh>
      ))}

      {/* Secondary middle feathers */}
      {secondaries.map((f, idx) => (
        <mesh
          key={`s-${idx}`}
          geometry={secondaryGeos[idx]}
          position={[side * f.x, f.y, f.z]}
          rotation={[f.rx, f.ry, f.rz]}
          castShadow
        >
          <meshStandardMaterial
            color={f.color}
            emissive="#f5b700"
            emissiveIntensity={0.1}
            metalness={0.2}
            roughness={0.38}
            flatShading
          />
        </mesh>
      ))}

      {/* Inner covert feathers */}
      {coverts.map((f, idx) => (
        <mesh
          key={`c-${idx}`}
          geometry={covertGeos[idx]}
          position={[side * f.x, f.y, f.z]}
          rotation={[f.rx, f.ry, f.rz]}
          castShadow
        >
          <meshStandardMaterial
            color={f.color}
            emissive="#fce000"
            emissiveIntensity={0.1}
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
          emissiveIntensity: 0.14,
          metalness: 0.18,
          roughness: 0.34,
          envMapIntensity: 1.25,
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
