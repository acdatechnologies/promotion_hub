import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

export interface Meeting3DSceneProps {
  progressRef: React.MutableRefObject<number>;
  isCompact: boolean;
  reducedMotion: boolean;
}

type CharacterAppearance = {
  skin: string;
  hair: string;
  hairStyle: "short" | "fade" | "parted" | "quiff" | "buzz";
  topColor: string;
  pantsColor: string;
  accentColor: string;
  glasses?: boolean;
  beard?: boolean;
  isSuit?: boolean;
  isHoodie?: boolean;
  tieColor?: string;
};

/**
 * Generates a crisp high-DPI canvas texture for the back of the 5 team hoodies
 * with the exact "VND MEDIA" brand name clearly visible.
 */
function createVndHoodieBackTexture(bgHex: string, textHex = "#fce000") {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle top/bottom studio stripes
  ctx.fillStyle = "rgba(252, 224, 0, 0.14)";
  ctx.fillRect(96, 154, 320, 6);
  ctx.fillRect(96, 290, 320, 6);

  // Exact brand text "VND MEDIA"
  ctx.fillStyle = textHex;
  ctx.font = "800 66px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("VND MEDIA", 256, 224);

  // Small subtitle bar
  ctx.fillStyle = "rgba(255, 249, 219, 0.72)";
  ctx.font = "600 20px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillText("CREATIVE STUDIO", 256, 268);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function OfficeChair({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Seat cushion */}
      <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.52, 0.08, 0.5]} />
        <meshStandardMaterial color="#1f1b18" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Backrest */}
      <mesh position={[0, 0.84, -0.22]} rotation={[-0.08, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.48, 0.68, 0.08]} />
        <meshStandardMaterial color="#1c1917" roughness={0.45} metalness={0.25} />
      </mesh>
      {/* Gold headrest trim */}
      <mesh position={[0, 1.18, -0.24]} castShadow>
        <boxGeometry args={[0.36, 0.04, 0.09]} />
        <meshStandardMaterial color="#fce000" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Armrests */}
      <mesh position={[-0.27, 0.65, -0.02]} castShadow>
        <boxGeometry args={[0.05, 0.04, 0.36]} />
        <meshStandardMaterial color="#292524" roughness={0.4} metalness={0.4} />
      </mesh>
      <mesh position={[0.27, 0.65, -0.02]} castShadow>
        <boxGeometry args={[0.05, 0.04, 0.36]} />
        <meshStandardMaterial color="#292524" roughness={0.4} metalness={0.4} />
      </mesh>
      {/* Pedestal & base */}
      <mesh position={[0, 0.24, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.045, 0.44, 8]} />
        <meshStandardMaterial color="#d4af37" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <cylinderGeometry args={[0.28, 0.3, 0.05, 5]} />
        <meshStandardMaterial color="#292524" metalness={0.6} roughness={0.35} />
      </mesh>
    </group>
  );
}

function StudioConferenceTable() {
  return (
    <group position={[0, 0, 0]}>
      {/* Main luxury oval/rectangular table top */}
      <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.08, 1.65]} />
        <meshStandardMaterial color="#26201b" roughness={0.32} metalness={0.18} />
      </mesh>
      {/* Golden edge inlay */}
      <mesh position={[0, 0.76, 0]}>
        <boxGeometry args={[3.44, 0.03, 1.69]} />
        <meshStandardMaterial color="#d9a400" metalness={0.7} roughness={0.28} />
      </mesh>
      {/* Table pedestals */}
      <mesh position={[-1.05, 0.37, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.18, 0.74, 12]} />
        <meshStandardMaterial color="#1c1917" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[1.05, 0.37, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.18, 0.74, 12]} />
        <meshStandardMaterial color="#1c1917" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Centerpiece laptop / creative tablet + warm desk lamp */}
      <mesh position={[0, 0.82, -0.35]} rotation={[0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.42, 0.02, 0.28]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.94, -0.49]} rotation={[-0.22, 0, 0]} castShadow>
        <boxGeometry args={[0.42, 0.26, 0.018]} />
        <meshStandardMaterial color="#18181b" emissive="#fce000" emissiveIntensity={0.22} />
      </mesh>
    </group>
  );
}

type CharacterPose = {
  x: number;
  y: number;
  z: number;
  rotY: number;
  sitBlend: number; // 0 = standing, 1 = seated
  walkPhase: number;
  walkAmp: number;
  rightArmRaise: number; // 0..1 for handshake / gesture
  leftArmGesture: number;
  headNod: number;
  headLookYaw: number;
};

/**
 * Articulated stylized 3D human character with skeletal-style limb pivots,
 * expressive eyes/brows, optional glasses/beard, suit/tie, or VND MEDIA hoodie.
 */
function StylizedCharacter({
  appearance,
  poseRef,
  hoodieBackTex,
}: {
  appearance: CharacterAppearance;
  poseRef: React.MutableRefObject<CharacterPose>;
  hoodieBackTex: THREE.CanvasTexture | null;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const pelvisRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftShinRef = useRef<THREE.Group>(null);
  const rightShinRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const p = poseRef.current;
    if (!rootRef.current) return;

    rootRef.current.position.set(p.x, p.y, p.z);
    rootRef.current.rotation.y = p.rotY;

    // Sitting lowers pelvis & bends hips/knees cleanly
    const sitDrop = p.sitBlend * 0.38;
    if (pelvisRef.current) {
      pelvisRef.current.position.y = 0.88 - sitDrop;
    }

    const walkSin = Math.sin(p.walkPhase) * p.walkAmp;
    const walkCos = Math.cos(p.walkPhase) * p.walkAmp;

    if (leftLegRef.current && rightLegRef.current && leftShinRef.current && rightShinRef.current) {
      const standLegL = walkSin * 0.52;
      const standLegR = -walkSin * 0.52;
      leftLegRef.current.rotation.x = THREE.MathUtils.lerp(standLegL, -1.42, p.sitBlend);
      rightLegRef.current.rotation.x = THREE.MathUtils.lerp(standLegR, -1.42, p.sitBlend);

      const kneeStandL = Math.max(0, -walkCos * 0.55);
      const kneeStandR = Math.max(0, walkCos * 0.55);
      leftShinRef.current.rotation.x = THREE.MathUtils.lerp(kneeStandL, 1.42, p.sitBlend);
      rightShinRef.current.rotation.x = THREE.MathUtils.lerp(kneeStandR, 1.42, p.sitBlend);
    }

    if (torsoRef.current) {
      torsoRef.current.rotation.x = p.sitBlend * 0.06 + p.rightArmRaise * 0.08;
      torsoRef.current.rotation.y = p.headLookYaw * 0.22;
    }

    if (headRef.current) {
      headRef.current.rotation.x = p.headNod;
      headRef.current.rotation.y = p.headLookYaw;
    }

    if (leftArmRef.current && rightArmRef.current) {
      // Natural arm swing when walking + expressive discussion gestures
      leftArmRef.current.rotation.x =
        -walkSin * 0.45 * (1 - p.sitBlend) - p.leftArmGesture * 0.65 - p.sitBlend * 0.25;
      leftArmRef.current.rotation.z = 0.08 + p.leftArmGesture * 0.18;

      rightArmRef.current.rotation.x =
        walkSin * 0.45 * (1 - p.sitBlend) - p.rightArmRaise * 1.05 - p.sitBlend * 0.22;
      rightArmRef.current.rotation.z = -0.08 - p.rightArmRaise * 0.14;
    }
  });

  return (
    <group ref={rootRef}>
      <group ref={pelvisRef} position={[0, 0.88, 0]}>
        {/* Hips */}
        <mesh castShadow>
          <boxGeometry args={[0.34, 0.16, 0.22]} />
          <meshStandardMaterial color={appearance.pantsColor} roughness={0.65} />
        </mesh>

        {/* Left & Right Legs with Knee Pivots */}
        <group ref={leftLegRef} position={[-0.1, -0.06, 0]}>
          <mesh position={[0, -0.2, 0]} castShadow>
            <capsuleGeometry args={[0.072, 0.28, 4, 8]} />
            <meshStandardMaterial color={appearance.pantsColor} roughness={0.65} />
          </mesh>
          <group ref={leftShinRef} position={[0, -0.4, 0]}>
            <mesh position={[0, -0.19, 0]} castShadow>
              <capsuleGeometry args={[0.062, 0.28, 4, 8]} />
              <meshStandardMaterial color={appearance.pantsColor} roughness={0.65} />
            </mesh>
            <mesh position={[0, -0.39, 0.04]} castShadow>
              <boxGeometry args={[0.1, 0.07, 0.18]} />
              <meshStandardMaterial color="#18181b" roughness={0.4} metalness={0.2} />
            </mesh>
          </group>
        </group>

        <group ref={rightLegRef} position={[0.1, -0.06, 0]}>
          <mesh position={[0, -0.2, 0]} castShadow>
            <capsuleGeometry args={[0.072, 0.28, 4, 8]} />
            <meshStandardMaterial color={appearance.pantsColor} roughness={0.65} />
          </mesh>
          <group ref={rightShinRef} position={[0, -0.4, 0]}>
            <mesh position={[0, -0.19, 0]} castShadow>
              <capsuleGeometry args={[0.062, 0.28, 4, 8]} />
              <meshStandardMaterial color={appearance.pantsColor} roughness={0.65} />
            </mesh>
            <mesh position={[0, -0.39, 0.04]} castShadow>
              <boxGeometry args={[0.1, 0.07, 0.18]} />
              <meshStandardMaterial color="#18181b" roughness={0.4} metalness={0.2} />
            </mesh>
          </group>
        </group>

        {/* Upper Torso */}
        <group ref={torsoRef} position={[0, 0.08, 0]}>
          <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.42, 0.5, 0.24]} />
            <meshStandardMaterial color={appearance.topColor} roughness={0.55} />
          </mesh>

          {/* VND MEDIA hoodie back print + hood */}
          {appearance.isHoodie ? (
            <>
              <mesh position={[0, 0.28, -0.126]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[0.38, 0.38]} />
                <meshStandardMaterial
                  map={hoodieBackTex}
                  color={hoodieBackTex ? "#ffffff" : appearance.accentColor}
                  roughness={0.5}
                  emissive="#fce000"
                  emissiveIntensity={0.08}
                />
              </mesh>
              {/* Relaxed hood collar */}
              <mesh position={[0, 0.5, -0.1]} rotation={[0.35, 0, 0]} castShadow>
                <boxGeometry args={[0.26, 0.14, 0.14]} />
                <meshStandardMaterial color={appearance.topColor} roughness={0.55} />
              </mesh>
              {/* Drawstrings */}
              <mesh position={[-0.05, 0.36, 0.126]}>
                <boxGeometry args={[0.015, 0.16, 0.01]} />
                <meshStandardMaterial color={appearance.accentColor} />
              </mesh>
              <mesh position={[0.05, 0.36, 0.126]}>
                <boxGeometry args={[0.015, 0.16, 0.01]} />
                <meshStandardMaterial color={appearance.accentColor} />
              </mesh>
            </>
          ) : null}

          {/* Formal suit shirt & tie */}
          {appearance.isSuit ? (
            <>
              <mesh position={[0, 0.36, 0.123]}>
                <boxGeometry args={[0.12, 0.28, 0.015]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.4} />
              </mesh>
              <mesh position={[0, 0.32, 0.132]}>
                <boxGeometry args={[0.045, 0.24, 0.012]} />
                <meshStandardMaterial color={appearance.tieColor ?? "#d97706"} roughness={0.35} />
              </mesh>
            </>
          ) : null}

          {/* Left & Right Arms */}
          <group ref={leftArmRef} position={[-0.27, 0.46, 0]}>
            <mesh position={[0, -0.22, 0]} castShadow>
              <capsuleGeometry args={[0.058, 0.36, 4, 8]} />
              <meshStandardMaterial color={appearance.topColor} roughness={0.55} />
            </mesh>
            <mesh position={[0, -0.46, 0]} castShadow>
              <sphereGeometry args={[0.055, 8, 8]} />
              <meshStandardMaterial color={appearance.skin} roughness={0.5} />
            </mesh>
          </group>

          <group ref={rightArmRef} position={[0.27, 0.46, 0]}>
            <mesh position={[0, -0.22, 0]} castShadow>
              <capsuleGeometry args={[0.058, 0.36, 4, 8]} />
              <meshStandardMaterial color={appearance.topColor} roughness={0.55} />
            </mesh>
            <mesh position={[0, -0.46, 0]} castShadow>
              <sphereGeometry args={[0.055, 8, 8]} />
              <meshStandardMaterial color={appearance.skin} roughness={0.5} />
            </mesh>
          </group>

          {/* Neck & Stylized Expressive Head */}
          <mesh position={[0, 0.55, 0]} castShadow>
            <cylinderGeometry args={[0.055, 0.065, 0.1, 8]} />
            <meshStandardMaterial color={appearance.skin} roughness={0.5} />
          </mesh>

          <group ref={headRef} position={[0, 0.72, 0]}>
            {/* Head */}
            <mesh castShadow>
              <boxGeometry args={[0.24, 0.26, 0.24]} />
              <meshStandardMaterial color={appearance.skin} roughness={0.48} />
            </mesh>

            {/* Hair style variations */}
            <mesh position={[0, 0.13, -0.01]} castShadow>
              <boxGeometry
                args={[
                  0.255,
                  appearance.hairStyle === "quiff" ? 0.11 : appearance.hairStyle === "buzz" ? 0.05 : 0.08,
                  0.255,
                ]}
              />
              <meshStandardMaterial color={appearance.hair} roughness={0.7} />
            </mesh>
            {appearance.hairStyle !== "fade" ? (
              <mesh position={[0, 0.03, -0.125]} castShadow>
                <boxGeometry args={[0.24, 0.16, 0.03]} />
                <meshStandardMaterial color={appearance.hair} roughness={0.7} />
              </mesh>
            ) : null}

            {/* Expressive Eyes & Brows */}
            <mesh position={[-0.055, 0.02, 0.123]}>
              <sphereGeometry args={[0.018, 6, 6]} />
              <meshStandardMaterial color="#18181b" />
            </mesh>
            <mesh position={[0.055, 0.02, 0.123]}>
              <sphereGeometry args={[0.018, 6, 6]} />
              <meshStandardMaterial color="#18181b" />
            </mesh>
            <mesh position={[-0.055, 0.058, 0.124]}>
              <boxGeometry args={[0.048, 0.014, 0.01]} />
              <meshStandardMaterial color={appearance.hair} />
            </mesh>
            <mesh position={[0.055, 0.058, 0.124]}>
              <boxGeometry args={[0.048, 0.014, 0.01]} />
              <meshStandardMaterial color={appearance.hair} />
            </mesh>

            {/* Subtle warm smile */}
            <mesh position={[0, -0.06, 0.123]}>
              <boxGeometry args={[0.065, 0.014, 0.01]} />
              <meshStandardMaterial color="#7c2d12" />
            </mesh>

            {/* Optional Glasses */}
            {appearance.glasses ? (
              <group position={[0, 0.02, 0.132]}>
                <mesh position={[-0.055, 0, 0]}>
                  <boxGeometry args={[0.07, 0.045, 0.012]} />
                  <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} wireframe />
                </mesh>
                <mesh position={[0.055, 0, 0]}>
                  <boxGeometry args={[0.07, 0.045, 0.012]} />
                  <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} wireframe />
                </mesh>
              </group>
            ) : null}

            {/* Optional Beard */}
            {appearance.beard ? (
              <mesh position={[0, -0.085, 0.03]}>
                <boxGeometry args={[0.244, 0.095, 0.2]} />
                <meshStandardMaterial color={appearance.hair} roughness={0.8} />
              </mesh>
            ) : null}
          </group>
        </group>
      </group>
    </group>
  );
}

const DIRECTOR_APPEARANCE: CharacterAppearance = {
  skin: "#c68642",
  hair: "#1c1917",
  hairStyle: "parted",
  topColor: "#292524",
  pantsColor: "#18181b",
  accentColor: "#fce000",
  isSuit: true,
  tieColor: "#fce000",
  beard: true,
};

const TEAM_APPEARANCES: CharacterAppearance[] = [
  {
    skin: "#d2996c",
    hair: "#1c1917",
    hairStyle: "quiff",
    topColor: "#1c1917",
    pantsColor: "#27272a",
    accentColor: "#fce000",
    isHoodie: true,
    glasses: true,
  },
  {
    skin: "#b87a4b",
    hair: "#09090b",
    hairStyle: "fade",
    topColor: "#27272a",
    pantsColor: "#18181b",
    accentColor: "#fce000",
    isHoodie: true,
    beard: true,
  },
  {
    skin: "#e0ac69",
    hair: "#292524",
    hairStyle: "short",
    topColor: "#1c1917",
    pantsColor: "#292524",
    accentColor: "#fce000",
    isHoodie: true,
  },
  {
    skin: "#a5693c",
    hair: "#18181b",
    hairStyle: "buzz",
    topColor: "#262626",
    pantsColor: "#171717",
    accentColor: "#fce000",
    isHoodie: true,
    glasses: true,
  },
  {
    skin: "#c98b55",
    hair: "#1c1917",
    hairStyle: "parted",
    topColor: "#1c1917",
    pantsColor: "#27272a",
    accentColor: "#fce000",
    isHoodie: true,
    beard: true,
  },
];

const CLIENT_APPEARANCES: CharacterAppearance[] = [
  {
    skin: "#e5b887",
    hair: "#3f3f46",
    hairStyle: "parted",
    topColor: "#1e293b",
    pantsColor: "#0f172a",
    accentColor: "#f59e0b",
    isSuit: true,
    tieColor: "#f59e0b",
    glasses: true,
  },
  {
    skin: "#b97a4b",
    hair: "#18181b",
    hairStyle: "short",
    topColor: "#312e81",
    pantsColor: "#1e1b4b",
    accentColor: "#fce000",
    isSuit: true,
    tieColor: "#eab308",
  },
];

function createDefaultPose(): CharacterPose {
  return {
    x: 0,
    y: 0,
    z: 0,
    rotY: 0,
    sitBlend: 0,
    walkPhase: 0,
    walkAmp: 0,
    rightArmRaise: 0,
    leftArmGesture: 0,
    headNod: 0,
    headLookYaw: 0,
  };
}

function MeetingStoryRig({
  progressRef,
  isCompact,
  reducedMotion,
}: {
  progressRef: React.MutableRefObject<number>;
  isCompact: boolean;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const hoodieBackTex = useMemo(() => createVndHoodieBackTexture("#1c1917", "#fce000"), []);

  useEffect(() => {
    return () => {
      hoodieBackTex?.dispose();
    };
  }, [hoodieBackTex]);

  const directorPose = useRef<CharacterPose>(createDefaultPose());
  const teamPoses = [
    useRef<CharacterPose>(createDefaultPose()),
    useRef<CharacterPose>(createDefaultPose()),
    useRef<CharacterPose>(createDefaultPose()),
    useRef<CharacterPose>(createDefaultPose()),
    useRef<CharacterPose>(createDefaultPose()),
  ];
  const clientPoses = [useRef<CharacterPose>(createDefaultPose()), useRef<CharacterPose>(createDefaultPose())];

  const desiredCam = useMemo(() => new THREE.Vector3(0, 1.8, 3.6), []);
  const desiredLook = useMemo(() => new THREE.Vector3(0, 1.1, -1.3), []);
  const currentLook = useMemo(() => new THREE.Vector3(0, 1.1, -1.3), []);

  // Seated positions around the conference table for 5 VND MEDIA team members
  const teamSeats: { x: number; z: number; rotY: number; startX: number; startZ: number }[] = [
    { x: -1.15, z: 1.25, rotY: Math.PI * 0.88, startX: -3.2, startZ: 4.8 },
    { x: -0.4, z: 1.32, rotY: Math.PI, startX: -1.6, startZ: 5.4 },
    { x: 0.45, z: 1.32, rotY: Math.PI, startX: 0.2, startZ: 5.8 },
    { x: 1.2, z: 1.25, rotY: -Math.PI * 0.88, startX: 1.8, startZ: 5.3 },
    { x: 2.1, z: 0.1, rotY: -Math.PI * 0.5, startX: 3.6, startZ: 4.4 },
  ];

  // Final collaboration spots for the 2 suited clients
  const clientTargets = [
    { startX: -1.2, startZ: -6.2, meetX: -2.25, meetZ: -0.45, rotY: Math.PI * 0.42 },
    { startX: 1.4, startZ: -6.5, meetX: 2.15, meetZ: -0.95, rotY: -Math.PI * 0.38 },
  ];

  useFrame((state) => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    // Scene timelines:
    // S1: 0.00 - 0.22 (Director seated)
    // S2: 0.22 - 0.52 (5 VND MEDIA team walk in, shake hands, sit & discuss)
    // S3: 0.52 - 0.78 (Clients arrive from background, look around, greet & shake hands)
    // S4: 0.78 - 1.00 (All collaborate together)
    const teamWalk = THREE.MathUtils.smoothstep(p, 0.18, 0.42);
    const teamHandshake = Math.sin(THREE.MathUtils.clamp((p - 0.36) / 0.12, 0, 1) * Math.PI);
    const teamSit = THREE.MathUtils.smoothstep(p, 0.44, 0.54);

    const clientWalk = THREE.MathUtils.smoothstep(p, 0.52, 0.74);
    const clientLookAround = Math.sin(THREE.MathUtils.clamp((p - 0.54) / 0.18, 0, 1) * Math.PI);
    const clientHandshake = Math.sin(THREE.MathUtils.clamp((p - 0.72) / 0.12, 0, 1) * Math.PI);
    const collab = THREE.MathUtils.smoothstep(p, 0.76, 0.96);

    // 1. Main Creative Director (seated at [0, 0, -1.32] facing +Z)
    directorPose.current = {
      x: 0,
      y: 0,
      z: -1.32,
      rotY: 0,
      sitBlend: 1,
      walkPhase: 0,
      walkAmp: 0,
      rightArmRaise: Math.max(teamHandshake * 0.85, clientHandshake * 0.75),
      leftArmGesture: 0.25 + Math.sin(t * 2.4) * 0.2 * (0.4 + collab * 0.6),
      headNod: Math.sin(t * 1.9) * 0.07,
      headLookYaw: Math.sin(t * 0.9) * 0.22,
    };

    // 2. Five VND MEDIA Team Members
    teamPoses.forEach((poseRef, idx) => {
      const seat = teamSeats[idx]!;
      const localWalk = THREE.MathUtils.clamp((teamWalk - idx * 0.04) / 0.82, 0, 1);
      const isWalking = localWalk > 0.02 && localWalk < 0.98;
      const x = THREE.MathUtils.lerp(seat.startX, seat.x, localWalk);
      const z = THREE.MathUtils.lerp(seat.startZ, seat.z, localWalk);
      // Walk facing forward (-Z toward director), then rotate to face table/director
      const rotY = THREE.MathUtils.lerp(Math.PI, seat.rotY, THREE.MathUtils.smoothstep(localWalk, 0.65, 1));

      poseRef.current = {
        x,
        y: 0,
        z,
        rotY,
        sitBlend: teamSit,
        walkPhase: localWalk * 18 + idx * 0.9,
        walkAmp: isWalking ? 1 : 0,
        rightArmRaise: idx === 1 ? teamHandshake * 0.9 : idx === 0 ? clientHandshake * 0.85 : 0,
        leftArmGesture: teamSit * (0.2 + Math.sin(t * 2.2 + idx * 1.3) * 0.22) * (0.5 + collab * 0.5),
        headNod: Math.sin(t * 2.1 + idx) * 0.08 * (teamSit + 0.3),
        headLookYaw: Math.sin(t * 1.1 + idx * 1.7) * 0.18,
      };
    });

    // 3. Business Clients in Formal Suits
    clientPoses.forEach((poseRef, idx) => {
      const target = clientTargets[idx]!;
      const localWalk = THREE.MathUtils.clamp((clientWalk - idx * 0.06) / 0.85, 0, 1);
      const isWalking = localWalk > 0.02 && localWalk < 0.98;
      const x = THREE.MathUtils.lerp(target.startX, target.meetX, localWalk);
      const z = THREE.MathUtils.lerp(target.startZ, target.meetZ, localWalk);
      const rotY = THREE.MathUtils.lerp(0, target.rotY, THREE.MathUtils.smoothstep(localWalk, 0.6, 1));

      poseRef.current = {
        x,
        y: 0,
        z,
        rotY,
        sitBlend: 0,
        walkPhase: localWalk * 16 + idx * 1.2,
        walkAmp: isWalking ? 1 : 0,
        rightArmRaise: clientHandshake * 0.9,
        leftArmGesture: collab * (0.25 + Math.sin(t * 2.5 + idx) * 0.2),
        headNod: Math.sin(t * 1.8 + idx) * 0.07,
        // Looking around searching for the VND MEDIA team while arriving
        headLookYaw: clientLookAround * Math.sin(t * 2.8 + idx * 2.1) * 0.45,
      };
    });

    // Cinematic scroll-synchronized camera choreography
    const zScale = isCompact ? 1.35 : 1;
    if (p < 0.25) {
      // Scene 1: Focus on the seated Main Director
      const u = p / 0.25;
      desiredCam.set(THREE.MathUtils.lerp(-0.4, 0.4, u), 1.55, 1.35 * zScale);
      desiredLook.set(0, 1.12, -1.3);
    } else if (p < 0.55) {
      // Scene 2: Pull back behind the 5 VND MEDIA hoodies so "VND MEDIA" on backs is clearly visible
      const u = (p - 0.25) / 0.3;
      desiredCam.set(THREE.MathUtils.lerp(0.4, -1.2, u), THREE.MathUtils.lerp(1.55, 2.05, u), 4.2 * zScale);
      desiredLook.set(0, 1.05, 0.15);
    } else if (p < 0.8) {
      // Scene 3: Angle toward the background to watch the suited clients enter & meet the team
      const u = (p - 0.55) / 0.25;
      desiredCam.set(THREE.MathUtils.lerp(-1.2, 2.7, u), 2.15, THREE.MathUtils.lerp(4.2, 3.2, u) * zScale);
      desiredLook.set(0, 1.08, -0.5);
    } else {
      // Scene 4: Grand collaboration orbit around the entire meeting table
      const u = (p - 0.8) / 0.2;
      const angle = THREE.MathUtils.lerp(0.65, -0.45, u);
      const radius = 4.9 * zScale;
      desiredCam.set(Math.sin(angle) * radius, 2.35, Math.cos(angle) * radius);
      desiredLook.set(0, 1.0, -0.2);
    }

    camera.position.lerp(desiredCam, 0.08);
    currentLook.lerp(desiredLook, 0.09);
    camera.lookAt(currentLook);
  });

  return (
    <>
      <StudioConferenceTable />

      {/* Main Creative Director Chair + 4 Team Chairs around table */}
      <OfficeChair position={[0, 0, -1.35]} rotationY={0} />
      <OfficeChair position={[-1.15, 0, 1.28]} rotationY={Math.PI * 0.88} />
      <OfficeChair position={[-0.4, 0, 1.35]} rotationY={Math.PI} />
      <OfficeChair position={[0.45, 0, 1.35]} rotationY={Math.PI} />
      <OfficeChair position={[1.2, 0, 1.28]} rotationY={-Math.PI * 0.88} />
      <OfficeChair position={[2.12, 0, 0.1]} rotationY={-Math.PI * 0.5} />

      {/* Main Seated Person */}
      <StylizedCharacter appearance={DIRECTOR_APPEARANCE} poseRef={directorPose} hoodieBackTex={null} />

      {/* Five VND MEDIA Hoodie Team Members */}
      {TEAM_APPEARANCES.map((app, i) => (
        <StylizedCharacter
          key={`team-${i}`}
          appearance={app}
          poseRef={teamPoses[i]!}
          hoodieBackTex={hoodieBackTex}
        />
      ))}

      {/* Two Suited Business Clients */}
      {CLIENT_APPEARANCES.map((app, i) => (
        <StylizedCharacter key={`client-${i}`} appearance={app} poseRef={clientPoses[i]!} hoodieBackTex={null} />
      ))}
    </>
  );
}

export function Meeting3DScene({ progressRef, isCompact, reducedMotion }: Meeting3DSceneProps) {
  return (
    <Canvas
      shadows
      dpr={isCompact ? [1, 1.5] : [1, 2]}
      camera={{
        position: [0, 1.55, isCompact ? 3.2 : 2.2],
        fov: isCompact ? 54 : 46,
        near: 0.1,
        far: 60,
      }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      className="h-full w-full"
    >
      <color attach="background" args={["#141210"]} />
      <fog attach="fog" args={["#141210", 11, 32]} />

      <ambientLight intensity={0.48} color="#fef3c7" />
      <directionalLight
        position={[5, 8, 6]}
        intensity={2.4}
        color="#fde68a"
        castShadow
        shadow-mapSize-width={isCompact ? 512 : 1024}
        shadow-mapSize-height={isCompact ? 512 : 1024}
      />
      <spotLight position={[-5, 6, -4]} angle={0.55} penumbra={0.8} intensity={36} color="#fce000" />
      <pointLight position={[0, 2.5, 2]} intensity={8} color="#fffbeb" distance={14} />

      <Environment preset="sunset" environmentIntensity={0.45} />

      <Suspense fallback={null}>
        <MeetingStoryRig progressRef={progressRef} isCompact={isCompact} reducedMotion={reducedMotion} />
      </Suspense>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#181512" metalness={0.2} roughness={0.82} />
      </mesh>

      <ContactShadows position={[0, 0.005, 0]} opacity={0.5} scale={16} blur={2.4} far={4} color="#000000" />
    </Canvas>
  );
}
