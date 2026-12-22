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

function createFeatherGeometry(length: number, width: number) {
  const shape = new THREE.Shape();
  const hw = width * 0.5;
  // Sleek, swept feather blade pointing outward/upward (+Y) from root (0,0)
  shape.moveTo(0, 0);
  shape.bezierCurveTo(hw * 0.95, length * 0.16, hw, length * 0.58, hw * 0.38, length * 0.88);
  shape.quadraticCurveTo(0, length * 1.04, -hw * 0.28, length * 0.88);
  shape.bezierCurveTo(-hw * 0.82, length * 0.55, -hw * 0.72, length * 0.16, 0, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.5,
    bevelEnabled: true,
    bevelThickness: 0.65,
    bevelSize: 0.55,
    bevelSegments: 1,
    curveSegments: 4,
  });
  return geo;
}

type FeatherSpec = {
  pos: [number, number, number];
  rot: [number, number, number];
  color: string;
  emissive: number;
};

function AngelWing({
  side,
  wingRef,
}: {
  side: 1 | -1;
  wingRef: React.RefObject<THREE.Group | null>;
}) {
  const { primaryGeos, secondaryGeos, covertGeos, crestGeos, archGeo, primaries, secondaries, coverts, crests } =
    useMemo(() => {
      // Ascending, swept-back Pegasus wing spine (like a soaring eagle/angel wing)
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(side * 28, 34, -18),
        new THREE.Vector3(side * 68, 76, -42),
        new THREE.Vector3(side * 116, 118, -68),
      ]);
      const spine = new THREE.TubeGeometry(curve, 14, 4.5, 5, false);

      // Helper to sample spine & build dense overlapping feather rows
      const pGeos: THREE.BufferGeometry[] = [];
      const pSpecs: FeatherSpec[] = [];
      const pCount = 12;
      for (let i = 0; i < pCount; i++) {
        const u = i / (pCount - 1); // 0 = inner, 1 = outer tip
        const t = 0.36 + u * 0.64;
        const pt = curve.getPoint(t);
        const len = 84 + u * 54; // Longest sweeping feathers at the upper outer tip (up to 138)
        const w = 17 - u * 3.5;
        pGeos.push(createFeatherGeometry(len, w));

        // Fan from outward-downward at mid-wing to sweeping UPWARD & OUTWARD at the tip
        const angleOut = THREE.MathUtils.lerp(2.05, 0.92, u);
        pSpecs.push({
          pos: [pt.x, pt.y, pt.z - 2],
          rot: [-0.28 - u * 0.14, side * (-0.22 - u * 0.16), side * -angleOut],
          color: u > 0.7 ? "#fffbeb" : u > 0.35 ? "#fef08a" : "#fce000",
          emissive: u > 0.65 ? 0.22 : 0.15,
        });
      }

      const sGeos: THREE.BufferGeometry[] = [];
      const sSpecs: FeatherSpec[] = [];
      const sCount = 10;
      for (let i = 0; i < sCount; i++) {
        const u = i / (sCount - 1);
        const t = 0.08 + u * 0.58;
        const pt = curve.getPoint(t);
        const len = 56 + u * 34;
        sGeos.push(createFeatherGeometry(len, 16 - u * 2));

        const angleOut = THREE.MathUtils.lerp(2.45, 1.65, u);
        sSpecs.push({
          pos: [pt.x, pt.y - 2, pt.z + 2],
          rot: [-0.22, side * -0.16, side * -angleOut],
          color: u > 0.5 ? "#fce000" : "#f59e0b",
          emissive: 0.12,
        });
      }

      const cGeos: THREE.BufferGeometry[] = [];
      const cSpecs: FeatherSpec[] = [];
      const cCount = 9;
      for (let i = 0; i < cCount; i++) {
        const u = i / (cCount - 1);
        const t = 0.05 + u * 0.72;
        const pt = curve.getPoint(t);
        const len = 38 + Math.sin(u * Math.PI) * 20;
        cGeos.push(createFeatherGeometry(len, 15));

        const angleOut = THREE.MathUtils.lerp(2.25, 1.35, u);
        cSpecs.push({
          pos: [pt.x, pt.y, pt.z + 5],
          rot: [-0.18, side * -0.12, side * -angleOut],
          color: u > 0.55 ? "#fef08a" : "#f5b700",
          emissive: 0.12,
        });
      }

      const crGeos: THREE.BufferGeometry[] = [];
      const crSpecs: FeatherSpec[] = [];
      const crCount = 7;
      for (let i = 0; i < crCount; i++) {
        const u = i / (crCount - 1);
        const t = 0.02 + u * 0.6;
        const pt = curve.getPoint(t);
        const len = 24 + u * 16;
        crGeos.push(createFeatherGeometry(len, 13));

        const angleOut = THREE.MathUtils.lerp(2.0, 1.2, u);
        crSpecs.push({
          pos: [pt.x, pt.y + 2, pt.z + 7],
          rot: [-0.14, side * -0.08, side * -angleOut],
          color: u > 0.4 ? "#fffbeb" : "#fce000",
          emissive: 0.18,
        });
      }

      return {
        primaryGeos: pGeos,
        secondaryGeos: sGeos,
        covertGeos: cGeos,
        crestGeos: crGeos,
        archGeo: spine,
        primaries: pSpecs,
        secondaries: sSpecs,
        coverts: cSpecs,
        crests: crSpecs,
      };
    }, [side]);

  useEffect(() => {
    return () => {
      primaryGeos.forEach((g) => g.dispose());
      secondaryGeos.forEach((g) => g.dispose());
      covertGeos.forEach((g) => g.dispose());
      crestGeos.forEach((g) => g.dispose());
      archGeo.dispose();
    };
  }, [primaryGeos, secondaryGeos, covertGeos, crestGeos, archGeo]);

  return (
    <group
      ref={wingRef}
      position={[side * 12, 128, 10]}
      rotation={[0.04, side * -0.12, side * 0.06]}
    >
      {/* Ascending wing spine */}
      <mesh geometry={archGeo} castShadow>
        <meshStandardMaterial
          color="#fef08a"
          emissive="#fce000"
          emissiveIntensity={0.2}
          metalness={0.2}
          roughness={0.32}
          flatShading
        />
      </mesh>

      {primaries.map((f, idx) => (
        <mesh key={`p-${idx}`} geometry={primaryGeos[idx]} position={f.pos} rotation={f.rot}>
          <meshStandardMaterial
            color={f.color}
            emissive="#fce000"
            emissiveIntensity={f.emissive}
            metalness={0.16}
            roughness={0.34}
            flatShading
          />
        </mesh>
      ))}

      {secondaries.map((f, idx) => (
        <mesh key={`s-${idx}`} geometry={secondaryGeos[idx]} position={f.pos} rotation={f.rot}>
          <meshStandardMaterial
            color={f.color}
            emissive="#f59e0b"
            emissiveIntensity={f.emissive}
            metalness={0.18}
            roughness={0.36}
            flatShading
          />
        </mesh>
      ))}

      {coverts.map((f, idx) => (
        <mesh key={`c-${idx}`} geometry={covertGeos[idx]} position={f.pos} rotation={f.rot}>
          <meshStandardMaterial
            color={f.color}
            emissive="#fce000"
            emissiveIntensity={f.emissive}
            metalness={0.18}
            roughness={0.36}
            flatShading
          />
        </mesh>
      ))}

      {crests.map((f, idx) => (
        <mesh key={`cr-${idx}`} geometry={crestGeos[idx]} position={f.pos} rotation={f.rot}>
          <meshStandardMaterial
            color={f.color}
            emissive="#fef08a"
            emissiveIntensity={f.emissive}
            metalness={0.16}
            roughness={0.32}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}

function GallopingHorse({
  progressRef,
  isCompact,
  reducedMotion,
  horsePosRef,
}: {
  progressRef: React.MutableRefObject<number>;
  isCompact: boolean;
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

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const dt = Math.min(delta, 0.05);
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);

    // On mobile, start at z=-7.5 so the Angel Horse is clearly visible at Stage 01 and gallops forward
    const startZ = isCompact ? -7.5 : -34;
    const endZ = isCompact ? 2.1 : 2.4;
    const targetZ = THREE.MathUtils.lerp(startZ, endZ, Math.pow(p, 0.92));
    // Slight natural lateral arc so the approach feels organic, ending dead-center in front of viewer
    const targetX = Math.sin(p * Math.PI) * (isCompact ? -0.25 : -0.45);
    // Scale increases naturally as the horse approaches (raw Horse.glb height ~183 units)
    const targetScale = THREE.MathUtils.lerp(isCompact ? 0.0088 : 0.0058, isCompact ? 0.0132 : 0.0142, p);

    groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX, 11, dt);
    groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 11, dt);
    groupRef.current.position.y = reducedMotion
      ? 0
      : Math.abs(Math.sin(state.clock.elapsedTime * 5.2)) * 0.045;

    groupRef.current.scale.setScalar(
      THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 11, dt),
    );

    // Subtle body yaw toward camera
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      Math.sin(p * Math.PI) * 0.08,
      9,
      dt,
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
    <group
      ref={groupRef}
      position={[0, 0, isCompact ? -3.5 : -34]}
      scale={isCompact ? 0.0105 : 0.0058}
    >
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
    const dt = Math.min(delta, 0.05);
    uniforms.uProgress.value = THREE.MathUtils.damp(
      uniforms.uProgress.value,
      progressRef.current,
      11,
      dt,
    );
    uniforms.uHorsePos.value.copy(horsePosRef.current);
    if (!reducedMotion) {
      uniforms.uTime.value += dt;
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

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);

    // Camera moves closer & slightly lower as the horse approaches
    const camX = Math.sin(p * Math.PI * 1.25) * (isCompact ? 0.35 : 1.15);
    const camY = THREE.MathUtils.lerp(isCompact ? 1.55 : 1.55, isCompact ? 1.3 : 1.15, p);
    const camZ = THREE.MathUtils.lerp(isCompact ? 9.4 : 8.8, isCompact ? 7.6 : 5.7, p);

    desiredPos.set(camX, camY, camZ);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredPos.x, 10, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredPos.y, 10, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredPos.z, 10, dt);

    // On portrait mobile, look slightly lower so the horse sits in the upper-center above the 4 stage cards
    const lookY = THREE.MathUtils.lerp(isCompact ? 0.55 : 0.75, isCompact ? 1.0 : 1.35, p);
    desiredLook.set(horsePosRef.current.x * 0.6, lookY, horsePosRef.current.z + 0.5);
    currentLook.x = THREE.MathUtils.damp(currentLook.x, desiredLook.x, 11, dt);
    currentLook.y = THREE.MathUtils.damp(currentLook.y, desiredLook.y, 11, dt);
    currentLook.z = THREE.MathUtils.damp(currentLook.z, desiredLook.z, 11, dt);
    camera.lookAt(currentLook);

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = THREE.MathUtils.lerp(isCompact ? 58 : 52, isCompact ? 52 : 39, p);
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 9, dt);
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}

export function Scroll3DScene({ progressRef, isCompact, reducedMotion }: Scroll3DSceneProps) {
  const horsePosRef = useRef(new THREE.Vector3(0, 0, -34));
  const dustCount = isCompact ? 450 : 900;

  return (
    <Canvas
      shadows
      dpr={isCompact ? [1, 1.25] : [1, 1.5]}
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
      <fog attach="fog" args={["#141210", isCompact ? 16 : 9, isCompact ? 55 : 42]} />

      {/* Cinematic warm rim & key lighting */}
      <ambientLight intensity={0.4} color="#fef3c7" />
      <directionalLight
        position={[6, 10, 6]}
        intensity={2.6}
        color="#fde047"
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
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
          isCompact={isCompact}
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
        frames={1}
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
