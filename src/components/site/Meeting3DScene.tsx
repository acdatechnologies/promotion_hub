import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

export interface Meeting3DSceneProps {
  progressRef: React.MutableRefObject<number>;
  isCompact: boolean;
  reducedMotion: boolean;
  backgroundMode?: "dark" | "ivory";
  paused?: boolean;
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
 * Generates a transparent high-DPI canvas texture with ONLY the crisp "VND MEDIA"
 * brand print so it sits directly on the hoodie fabric without a square box.
 */
function createVndHoodieBackTexture(textHex = "#fce000") {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 512, 512);

  // Crisp "VND MEDIA" brand print
  ctx.fillStyle = textHex;
  ctx.font = "800 72px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("VND MEDIA", 256, 232);

  // Subtle accent underline & studio tag
  ctx.fillStyle = "rgba(252, 224, 0, 0.7)";
  ctx.fillRect(136, 274, 240, 5);

  ctx.fillStyle = "rgba(255, 249, 219, 0.85)";
  ctx.font = "700 22px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillText("CREATIVE STUDIO", 256, 306);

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
 * Sculpted relaxed-fit human torso matching the reference 3D character:
 * straight relaxed hem -> smooth chest -> seamless sloped shoulders -> short neck base.
 */
let sharedTorsoGeo: THREE.LatheGeometry | null = null;

function getSharedHumanTorsoGeometry() {
  if (!sharedTorsoGeo) {
    const pts = [
      new THREE.Vector2(0.01, 0.0),
      new THREE.Vector2(0.162, 0.015), // relaxed hem
      new THREE.Vector2(0.164, 0.16),  // straight relaxed torso
      new THREE.Vector2(0.172, 0.34),  // soft chest
      new THREE.Vector2(0.158, 0.43),  // seamless shoulder slope
      new THREE.Vector2(0.068, 0.48),  // collar base
      new THREE.Vector2(0.01, 0.49),
    ];
    sharedTorsoGeo = new THREE.LatheGeometry(pts, 24);
    sharedTorsoGeo.computeVertexNormals();
  }
  return sharedTorsoGeo;
}

/**
 * Articulated Pixar/clay-style 3D human character with sculpted LatheGeometry torso,
 * natural elbow-jointed arms, wavy hair clusters, curved smile/nose/ears,
 * suit/tie, or "VND MEDIA" branded hoodie.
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
  const leftElbowRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftShinRef = useRef<THREE.Group>(null);
  const rightShinRef = useRef<THREE.Group>(null);

  const torsoGeo = useMemo(() => getSharedHumanTorsoGeometry(), []);

  useFrame(() => {
    const p = poseRef.current;
    if (!rootRef.current) return;

    rootRef.current.position.set(p.x, p.y, p.z);
    rootRef.current.rotation.y = p.rotY;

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

    if (leftArmRef.current && rightArmRef.current && leftElbowRef.current && rightElbowRef.current) {
      leftArmRef.current.rotation.x =
        -walkSin * 0.35 * (1 - p.sitBlend) - p.leftArmGesture * 0.45 - p.sitBlend * 0.18;
      leftArmRef.current.rotation.z = 0.14 + p.leftArmGesture * 0.16;
      leftElbowRef.current.rotation.x = -0.32 - p.sitBlend * 0.48 - p.leftArmGesture * 0.55;

      rightArmRef.current.rotation.x =
        walkSin * 0.35 * (1 - p.sitBlend) - p.rightArmRaise * 0.72 - p.sitBlend * 0.16;
      rightArmRef.current.rotation.z = -0.14 - p.rightArmRaise * 0.12;
      rightElbowRef.current.rotation.x = -0.32 - p.sitBlend * 0.42 - p.rightArmRaise * 0.65;
    }
  });

  const cuffColor = appearance.isHoodie ? appearance.accentColor : appearance.topColor;

  return (
    <group ref={rootRef}>
      <group ref={pelvisRef} position={[0, 0.88, 0]}>
        {/* Smooth Rounded Hips */}
        <mesh scale={[1.1, 0.68, 0.8]} castShadow>
          <sphereGeometry args={[0.145, 18, 16]} />
          <meshStandardMaterial color={appearance.pantsColor} roughness={0.68} />
        </mesh>

        {/* Left & Right Smooth Tapered Legs */}
        <group ref={leftLegRef} position={[-0.088, -0.05, 0]}>
          <mesh position={[0, -0.2, 0]} castShadow>
            <capsuleGeometry args={[0.068, 0.28, 8, 16]} />
            <meshStandardMaterial color={appearance.pantsColor} roughness={0.68} />
          </mesh>
          <group ref={leftShinRef} position={[0, -0.4, 0]}>
            <mesh position={[0, -0.19, 0]} castShadow>
              <capsuleGeometry args={[0.058, 0.28, 8, 16]} />
              <meshStandardMaterial color={appearance.pantsColor} roughness={0.68} />
            </mesh>
            <mesh position={[0, -0.39, 0.04]} scale={[0.9, 0.65, 1.45]} castShadow>
              <sphereGeometry args={[0.062, 14, 12]} />
              <meshStandardMaterial color="#18181b" roughness={0.45} metalness={0.15} />
            </mesh>
          </group>
        </group>

        <group ref={rightLegRef} position={[0.088, -0.05, 0]}>
          <mesh position={[0, -0.2, 0]} castShadow>
            <capsuleGeometry args={[0.068, 0.28, 8, 16]} />
            <meshStandardMaterial color={appearance.pantsColor} roughness={0.68} />
          </mesh>
          <group ref={rightShinRef} position={[0, -0.4, 0]}>
            <mesh position={[0, -0.19, 0]} castShadow>
              <capsuleGeometry args={[0.058, 0.28, 8, 16]} />
              <meshStandardMaterial color={appearance.pantsColor} roughness={0.68} />
            </mesh>
            <mesh position={[0, -0.39, 0.04]} scale={[0.9, 0.65, 1.45]} castShadow>
              <sphereGeometry args={[0.062, 14, 12]} />
              <meshStandardMaterial color="#18181b" roughness={0.45} metalness={0.15} />
            </mesh>
          </group>
        </group>

        {/* Sculpted Human-Proportioned Torso */}
        <group ref={torsoRef} position={[0, 0.04, 0]}>
          <mesh geometry={torsoGeo} scale={[1.15, 1, 0.72]} castShadow receiveShadow>
            <meshStandardMaterial color={appearance.topColor} roughness={0.64} />
          </mesh>

          {/* Soft collar / neckline */}
          <mesh position={[0, 0.475, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.072, 0.018, 10, 20]} />
            <meshStandardMaterial color={appearance.isSuit ? "#f8fafc" : appearance.topColor} roughness={0.58} />
          </mesh>

          {/* VND MEDIA hoodie back print, ribbed hem, kangaroo pocket & draped hood */}
          {appearance.isHoodie ? (
            <>
              {/* Transparent curved-back VND MEDIA print (no square box) */}
              <mesh position={[0, 0.27, -0.13]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[0.3, 0.3]} />
                <meshStandardMaterial
                  map={hoodieBackTex}
                  transparent
                  alphaTest={0.05}
                  depthWrite={false}
                  roughness={0.5}
                  emissive="#fce000"
                  emissiveMap={hoodieBackTex}
                  emissiveIntensity={0.22}
                />
              </mesh>
              {/* Draped U-shaped hood wrapping around neck & upper back */}
              <mesh position={[0, 0.48, -0.02]} rotation={[0.55, 0, 0]} castShadow>
                <torusGeometry args={[0.105, 0.042, 12, 22, Math.PI * 1.45]} />
                <meshStandardMaterial color={appearance.topColor} roughness={0.68} />
              </mesh>
              <mesh position={[0, 0.43, -0.105]} rotation={[0.25, 0, 0]} scale={[1.2, 0.55, 0.6]} castShadow>
                <sphereGeometry args={[0.105, 16, 12]} />
                <meshStandardMaterial color={appearance.topColor} roughness={0.68} />
              </mesh>
              {/* Ribbed hoodie waist hem */}
              <mesh position={[0, 0.035, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.15, 0.72, 1]}>
                <torusGeometry args={[0.145, 0.022, 10, 24]} />
                <meshStandardMaterial color={appearance.topColor} roughness={0.72} />
              </mesh>
              {/* Front kangaroo pocket */}
              <mesh position={[0, 0.14, 0.112]} scale={[1.15, 0.7, 0.45]} castShadow>
                <sphereGeometry args={[0.095, 14, 12]} />
                <meshStandardMaterial color={appearance.topColor} roughness={0.7} />
              </mesh>
              {/* Hoodie drawstrings */}
              <mesh position={[-0.038, 0.37, 0.125]}>
                <capsuleGeometry args={[0.006, 0.11, 4, 8]} />
                <meshStandardMaterial color={appearance.accentColor} roughness={0.5} />
              </mesh>
              <mesh position={[0.038, 0.37, 0.125]}>
                <capsuleGeometry args={[0.006, 0.11, 4, 8]} />
                <meshStandardMaterial color={appearance.accentColor} roughness={0.5} />
              </mesh>
            </>
          ) : null}

          {/* Formal suit shirt & tie */}
          {appearance.isSuit ? (
            <>
              <mesh position={[0, 0.36, 0.12]} scale={[0.85, 1, 0.3]}>
                <capsuleGeometry args={[0.05, 0.17, 6, 12]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.32, 0.132]}>
                <capsuleGeometry args={[0.016, 0.17, 6, 10]} />
                <meshStandardMaterial color={appearance.tieColor ?? "#d97706"} roughness={0.38} />
              </mesh>
            </>
          ) : null}

          {/* Left & Right Seamless Arms with Elbow & Fingered Hands (matching reference) */}
          <group ref={leftArmRef} position={[-0.172, 0.405, 0]}>
            <mesh position={[0, -0.1, 0]} castShadow>
              <capsuleGeometry args={[0.058, 0.16, 10, 16]} />
              <meshStandardMaterial color={appearance.topColor} roughness={0.7} />
            </mesh>
            <group ref={leftElbowRef} position={[0, -0.2, 0]}>
              <mesh position={[0, -0.095, 0]} castShadow>
                <capsuleGeometry args={[0.048, 0.15, 10, 16]} />
                <meshStandardMaterial
                  color={appearance.isHoodie || appearance.isSuit ? appearance.topColor : appearance.skin}
                  roughness={0.7}
                />
              </mesh>
              {/* Wrist cuff */}
              <mesh position={[0, -0.178, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <torusGeometry args={[0.044, 0.009, 8, 16]} />
                <meshStandardMaterial color={cuffColor} roughness={0.65} />
              </mesh>
              {/* Sculpted Hand + Fingers + Thumb */}
              <group position={[0, -0.215, 0.01]}>
                <mesh scale={[0.85, 1.0, 0.65]} castShadow>
                  <sphereGeometry args={[0.038, 12, 12]} />
                  <meshStandardMaterial color={appearance.skin} roughness={0.72} />
                </mesh>
                {[-0.018, -0.006, 0.006, 0.018].map((fx, fi) => (
                  <mesh key={fi} position={[fx, -0.032, 0]} castShadow>
                    <capsuleGeometry args={[0.007, 0.022, 4, 6]} />
                    <meshStandardMaterial color={appearance.skin} roughness={0.72} />
                  </mesh>
                ))}
                <mesh position={[0.028, -0.012, 0.014]} rotation={[0, 0, -0.5]} castShadow>
                  <capsuleGeometry args={[0.0075, 0.018, 4, 6]} />
                  <meshStandardMaterial color={appearance.skin} roughness={0.72} />
                </mesh>
              </group>
            </group>
          </group>

          <group ref={rightArmRef} position={[0.172, 0.405, 0]}>
            <mesh position={[0, -0.1, 0]} castShadow>
              <capsuleGeometry args={[0.058, 0.16, 10, 16]} />
              <meshStandardMaterial color={appearance.topColor} roughness={0.7} />
            </mesh>
            <group ref={rightElbowRef} position={[0, -0.2, 0]}>
              <mesh position={[0, -0.095, 0]} castShadow>
                <capsuleGeometry args={[0.048, 0.15, 10, 16]} />
                <meshStandardMaterial
                  color={appearance.isHoodie || appearance.isSuit ? appearance.topColor : appearance.skin}
                  roughness={0.7}
                />
              </mesh>
              {/* Wrist cuff */}
              <mesh position={[0, -0.178, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <torusGeometry args={[0.044, 0.009, 8, 16]} />
                <meshStandardMaterial color={cuffColor} roughness={0.65} />
              </mesh>
              {/* Sculpted Hand + Fingers + Thumb */}
              <group position={[0, -0.215, 0.01]}>
                <mesh scale={[0.85, 1.0, 0.65]} castShadow>
                  <sphereGeometry args={[0.038, 12, 12]} />
                  <meshStandardMaterial color={appearance.skin} roughness={0.72} />
                </mesh>
                {[-0.018, -0.006, 0.006, 0.018].map((fx, fi) => (
                  <mesh key={fi} position={[fx, -0.032, 0]} castShadow>
                    <capsuleGeometry args={[0.007, 0.022, 4, 6]} />
                    <meshStandardMaterial color={appearance.skin} roughness={0.72} />
                  </mesh>
                ))}
                <mesh position={[-0.028, -0.012, 0.014]} rotation={[0, 0, 0.5]} castShadow>
                  <capsuleGeometry args={[0.0075, 0.018, 4, 6]} />
                  <meshStandardMaterial color={appearance.skin} roughness={0.72} />
                </mesh>
              </group>
            </group>
          </group>

          {/* Natural Short Neck (matching reference proportions) */}
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.046, 0.056, 0.065, 14]} />
            <meshStandardMaterial color={appearance.skin} roughness={0.72} />
          </mesh>

          {/* Pixar/Clay-Style Rounded Expressive Head */}
          <group ref={headRef} position={[0, 0.67, 0]}>
            {/* Main smooth oval head */}
            <mesh scale={[0.94, 1.08, 0.94]} castShadow>
              <sphereGeometry args={[0.148, 24, 24]} />
              <meshStandardMaterial color={appearance.skin} roughness={0.58} metalness={0.02} />
            </mesh>

            {/* Cute Rounded Ears */}
            <mesh position={[-0.14, -0.01, -0.01]} scale={[0.65, 1, 0.75]} castShadow>
              <sphereGeometry args={[0.034, 12, 12]} />
              <meshStandardMaterial color={appearance.skin} roughness={0.58} />
            </mesh>
            <mesh position={[0.14, -0.01, -0.01]} scale={[0.65, 1, 0.75]} castShadow>
              <sphereGeometry args={[0.034, 12, 12]} />
              <meshStandardMaterial color={appearance.skin} roughness={0.58} />
            </mesh>

            {/* Cute Sculpted Nose */}
            <mesh position={[0, -0.018, 0.142]} scale={[0.85, 1.05, 1.1]} castShadow>
              <sphereGeometry args={[0.02, 12, 12]} />
              <meshStandardMaterial color={appearance.skin} roughness={0.54} />
            </mesh>

            {/* Sculpted Organic Hair Clusters (no boxy blocks) */}
            <group>
              <mesh position={[0, 0.115, -0.01]} scale={[1.05, 0.65, 1.02]} castShadow>
                <sphereGeometry args={[0.142, 20, 16]} />
                <meshStandardMaterial color={appearance.hair} roughness={0.72} />
              </mesh>
              <mesh position={[0, 0.04, -0.065]} scale={[0.98, 0.95, 0.85]} castShadow>
                <sphereGeometry args={[0.138, 18, 16]} />
                <meshStandardMaterial color={appearance.hair} roughness={0.72} />
              </mesh>
              {appearance.hairStyle === "quiff" || appearance.hairStyle === "parted" ? (
                <>
                  <mesh position={[0.03, 0.165, 0.04]} scale={[1.1, 0.7, 1.0]} castShadow>
                    <sphereGeometry args={[0.085, 16, 14]} />
                    <meshStandardMaterial color={appearance.hair} roughness={0.72} />
                  </mesh>
                  <mesh position={[-0.07, 0.145, 0.01]} scale={[0.9, 0.7, 0.9]} castShadow>
                    <sphereGeometry args={[0.072, 14, 12]} />
                    <meshStandardMaterial color={appearance.hair} roughness={0.72} />
                  </mesh>
                </>
              ) : null}
            </group>

            {/* Expressive Glossy Eyes */}
            <mesh position={[-0.048, 0.022, 0.132]}>
              <sphereGeometry args={[0.014, 12, 12]} />
              <meshStandardMaterial color="#18181b" roughness={0.18} />
            </mesh>
            <mesh position={[0.048, 0.022, 0.132]}>
              <sphereGeometry args={[0.014, 12, 12]} />
              <meshStandardMaterial color="#18181b" roughness={0.18} />
            </mesh>

            {/* Soft Arched Eyebrows */}
            <mesh position={[-0.048, 0.056, 0.132]} rotation={[0, 0, Math.PI / 2 + 0.12]}>
              <capsuleGeometry args={[0.006, 0.032, 4, 8]} />
              <meshStandardMaterial color={appearance.hair} roughness={0.7} />
            </mesh>
            <mesh position={[0.048, 0.056, 0.132]} rotation={[0, 0, Math.PI / 2 - 0.12]}>
              <capsuleGeometry args={[0.006, 0.032, 4, 8]} />
              <meshStandardMaterial color={appearance.hair} roughness={0.7} />
            </mesh>

            {/* Warm Curved Smile */}
            <mesh position={[0, -0.058, 0.131]} rotation={[0.15, 0, Math.PI * 1.1]}>
              <torusGeometry args={[0.025, 0.006, 8, 16, Math.PI * 0.8]} />
              <meshStandardMaterial color="#7c2d12" roughness={0.5} />
            </mesh>

            {/* Optional Round/Stylish Glasses */}
            {appearance.glasses ? (
              <group position={[0, 0.022, 0.142]}>
                <mesh position={[-0.048, 0, 0]}>
                  <torusGeometry args={[0.028, 0.004, 8, 20]} />
                  <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
                </mesh>
                <mesh position={[0.048, 0, 0]}>
                  <torusGeometry args={[0.028, 0.004, 8, 20]} />
                  <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
                </mesh>
                <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.003, 0.003, 0.04, 6]} />
                  <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
                </mesh>
              </group>
            ) : null}

            {/* Smooth Sculpted Beard (like Image 2) */}
            {appearance.beard ? (
              <group>
                <mesh position={[0, -0.072, 0.025]} scale={[0.97, 0.72, 0.94]} castShadow>
                  <sphereGeometry args={[0.138, 20, 16]} />
                  <meshStandardMaterial color={appearance.hair} roughness={0.78} />
                </mesh>
                {/* Soft smile cutout inside beard */}
                <mesh position={[0, -0.062, 0.138]} scale={[1.1, 0.5, 0.5]}>
                  <sphereGeometry args={[0.024, 12, 10]} />
                  <meshStandardMaterial color="#f8fafc" roughness={0.35} />
                </mesh>
              </group>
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
  const hoodieBackTex = useMemo(() => createVndHoodieBackTexture("#fce000"), []);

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

  // Final collaboration spots for the 2 suited clients (start off-screen to the sides in Scene 01 & 02)
  const clientTargets = [
    { startX: -10, startZ: -8, meetX: -2.25, meetZ: -0.45, rotY: Math.PI * 0.42 },
    { startX: 10, startZ: -8.5, meetX: 2.15, meetZ: -0.95, rotY: -Math.PI * 0.38 },
  ];

  useFrame((state, delta) => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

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

    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredCam.x, 7, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredCam.y, 7, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredCam.z, 7, dt);
    currentLook.x = THREE.MathUtils.damp(currentLook.x, desiredLook.x, 8, dt);
    currentLook.y = THREE.MathUtils.damp(currentLook.y, desiredLook.y, 8, dt);
    currentLook.z = THREE.MathUtils.damp(currentLook.z, desiredLook.z, 8, dt);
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

export function Meeting3DScene({
  progressRef,
  isCompact,
  reducedMotion,
  backgroundMode = "dark",
  paused = false,
}: Meeting3DSceneProps) {
  const isIvory = backgroundMode === "ivory";
  const bgHex = isIvory ? "#fbf9f1" : "#141210";
  const floorHex = isIvory ? "#f4efe0" : "#181512";

  return (
    <Canvas
      shadows={!isIvory}
      frameloop={paused ? "never" : "always"}
      dpr={isIvory ? (isCompact ? [1, 1.15] : [1, 1.25]) : isCompact ? [1, 1.25] : [1, 1.5]}
      camera={{
        position: [0, 1.55, isCompact ? 3.2 : 2.2],
        fov: isCompact ? 54 : 46,
        near: 0.1,
        far: 60,
      }}
      gl={{ antialias: !isIvory, powerPreference: "high-performance", alpha: true }}
      className="h-full w-full"
    >
      <color attach="background" args={[bgHex]} />
      <fog attach="fog" args={[bgHex, isIvory ? 12 : 11, isIvory ? 34 : 32]} />

      <ambientLight intensity={isIvory ? 0.85 : 0.48} color="#fef3c7" />
      <directionalLight
        position={[5, 8, 6]}
        intensity={isIvory ? 1.85 : 2.4}
        color="#fde68a"
        castShadow={!isIvory}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />
      <spotLight position={[-5, 6, -4]} angle={0.55} penumbra={0.8} intensity={isIvory ? 18 : 36} color="#fce000" />
      <pointLight position={[0, 2.5, 2]} intensity={isIvory ? 4 : 8} color="#fffbeb" distance={14} />

      <Environment preset="sunset" environmentIntensity={isIvory ? 0.55 : 0.45} />

      <Suspense fallback={null}>
        <MeetingStoryRig progressRef={progressRef} isCompact={isCompact} reducedMotion={reducedMotion} />
      </Suspense>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow={!isIvory}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color={floorHex} metalness={0.08} roughness={0.88} />
      </mesh>

      <ContactShadows
        position={[0, 0.005, 0]}
        frames={1}
        opacity={isIvory ? 0.25 : 0.5}
        scale={16}
        blur={2.4}
        far={4}
        color="#000000"
      />
    </Canvas>
  );
}
