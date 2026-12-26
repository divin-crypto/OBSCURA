import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles, useGLTF, OrbitControls, MeshDistortMaterial, Float, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { models } from "../lib/assets";

export const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  componentDidCatch() {}
  render() { return this.state.err ? this.props.fallback : this.props.children; }
}

/** Canvas with a static fallback for devices that cannot do WebGL */
export function SafeCanvas({ fallback, children, camera, className = "" }: { fallback: ReactNode; children: ReactNode; camera?: { position: [number, number, number]; fov: number }; className?: string }) {
  const ok = useMemo(hasWebGL, []);
  if (!ok) return <>{fallback}</>;
  return (
    <Boundary fallback={fallback}>
      <Canvas
        className={className}
        dpr={[1, 1.75]}
        camera={camera ?? { position: [0, 0, 7], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05; }}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </Boundary>
  );
}

/** Procedural studio lighting — no network HDRs needed */
export function StudioEnv() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={["#020202"]} />
      <Lightformer form="rect" intensity={7} position={[0, 5, -4]} scale={[14, 2.2, 1]} />
      <Lightformer form="rect" intensity={3.5} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 7, 1]} />
      <Lightformer form="rect" intensity={5} position={[6, 0.5, 3]} rotation-y={-Math.PI / 2} scale={[1.6, 9, 1]} />
      <Lightformer form="rect" intensity={2} position={[0, -4, 3]} rotation-x={Math.PI / 2} scale={[10, 3, 1]} />
      <Lightformer form="ring" intensity={2.2} position={[0, 1, 6]} scale={5} />
    </Environment>
  );
}

export type Variant = "chrome" | "silver" | "obsidian" | "ceramic" | "wire";
const makeMat = (v: Variant): THREE.Material => {
  switch (v) {
    case "obsidian":
      return new THREE.MeshPhysicalMaterial({ color: "#0b0b0b", metalness: 0.85, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.3 });
    case "silver":
      return new THREE.MeshStandardMaterial({ color: "#e4e7ee", metalness: 1, roughness: 0.2, envMapIntensity: 2.4 });
    case "ceramic":
      return new THREE.MeshPhysicalMaterial({ color: "#ecebe6", metalness: 0, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.2, envMapIntensity: 1 });
    case "wire":
      return new THREE.MeshBasicMaterial({ color: "#f5f5f2", wireframe: true, transparent: true, opacity: 0.55 });
    default:
      return new THREE.MeshStandardMaterial({ color: "#ffffff", metalness: 1, roughness: 0.1, envMapIntensity: 1.4 });
  }
};

export function Model({ url, variant = "chrome", height = 3, play = false, rotationY = 0 }: { url: string; variant?: Variant; height?: number; play?: boolean; rotationY?: number }) {
  const gltf = useGLTF(url);
  const group = useRef<THREE.Group>(null);
  const mat = useMemo(() => makeMat(variant), [variant]);
  const { obj, scale, center } = useMemo(() => {
    const c = cloneSkinned(gltf.scene) as THREE.Object3D;
    c.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.material = mat;
        m.castShadow = false;
        m.frustumCulled = false;
      }
    });
    const box = new THREE.Box3().setFromObject(c);
    const size = box.getSize(new THREE.Vector3());
    const ctr = box.getCenter(new THREE.Vector3());
    return { obj: c, scale: height / Math.max(size.y, size.x * 0.8), center: ctr };
  }, [gltf, mat, height]);
  const { actions, names } = useAnimations(gltf.animations, group);
  useEffect(() => {
    if (play && names[0]) actions[names[0]]?.reset().play();
    return () => { if (names[0]) actions[names[0]]?.stop(); };
  }, [actions, names, play]);
  return (
    <group ref={group} rotation-y={rotationY}>
      <group scale={scale}>
        <primitive object={obj} position={[-center.x, -center.y, -center.z]} />
      </group>
    </group>
  );
}

const mouse = { x: 0, y: 0 };
if (typeof window !== "undefined") {
  window.addEventListener("pointermove", (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
  });
}

/* ------------------------------ HERO ------------------------------ */
function HeroBust() {
  const g = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const fit = THREE.MathUtils.clamp(viewport.width / 5.2, 0.5, 1);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((s, dt) => {
    if (!g.current) return;
    const t = s.clock.elapsedTime;
    const scroll = window.scrollY / window.innerHeight;
    const ty = mouse.x * 0.55 + Math.sin(t * 0.35) * 0.18 + scroll * 1.4;
    const tx = -mouse.y * 0.18 + scroll * 0.15;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, ty, 3, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, tx, 3, dt);
    g.current.position.y = THREE.MathUtils.damp(g.current.position.y, (fit < 1 ? 0.35 : -0.15) - scroll * 0.6, 3, dt);
    if (ring.current) { ring.current.rotation.z = t * 0.08; ring.current.rotation.x = 1.15 + Math.sin(t * 0.2) * 0.1 + mouse.y * 0.2; }
  });
  return (
    <>
      <group ref={g} scale={fit}>
        <Model url={models.bust} variant="chrome" height={3.5} rotationY={Math.PI} />
      </group>
      <mesh ref={ring} position={[0, 0, -0.5]}>
        <torusGeometry args={[3.1, 0.006, 8, 200]} />
        <meshBasicMaterial color="#f5f5f2" transparent opacity={0.45} />
      </mesh>
      <Sparkles count={70} scale={[9, 5, 3]} size={2.2} speed={0.25} opacity={0.6} color="#ffffff" />
    </>
  );
}

export function HeroScene({ fallback }: { fallback: ReactNode }) {
  return (
    <SafeCanvas fallback={fallback} camera={{ position: [0, 0, 7.2], fov: 35 }}>
      <StudioEnv />
      <HeroBust />
    </SafeCanvas>
  );
}

/* ------------------------- LIQUID CHROME BLOB ------------------------- */
function Blob({ strong }: { strong?: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<{ distort: number; speed: number } | null>(null);
  useFrame((_, dt) => {
    if (!mesh.current || !mat.current) return;
    const len = Math.min(1, Math.hypot(mouse.x, mouse.y));
    mat.current.distort = THREE.MathUtils.damp(mat.current.distort, 0.32 + len * (strong ? 0.5 : 0.35), 2.5, dt);
    mat.current.speed = 1.2 + len * 2.2;
    mesh.current.rotation.y += dt * 0.15;
    mesh.current.position.x = THREE.MathUtils.damp(mesh.current.position.x, mouse.x * 0.7, 2, dt);
    mesh.current.position.y = THREE.MathUtils.damp(mesh.current.position.y, mouse.y * 0.4, 2, dt);
  });
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.7, 64]} />
        <MeshDistortMaterial ref={mat as never} color="#ffffff" metalness={1} roughness={0.04} distort={0.4} speed={1.5} envMapIntensity={1.6} />
      </mesh>
    </Float>
  );
}
export function ChromeBlob({ fallback, strong }: { fallback: ReactNode; strong?: boolean }) {
  return (
    <SafeCanvas fallback={fallback} camera={{ position: [0, 0, 6], fov: 38 }}>
      <StudioEnv />
      <Blob strong={strong} />
    </SafeCanvas>
  );
}

/* ------------------------ LIQUID METAL BACKDROP ------------------------ */
const liquidVert = `varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const liquidFrag = `precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uRes;
vec2 warp(vec2 p, float t){
  for (int i = 0; i < 3; i++) {
    p += 0.55 * vec2(sin(p.y * 1.7 + t * 0.7), cos(p.x * 1.3 - t * 0.6));
  }
  return p;
}
void main(){
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * 2.2;
  vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0) * 2.2;
  float d = length(p - m);
  p += (p - m) * exp(-d * 2.2) * 0.45; // cursor pushes the metal
  vec2 q = warp(p, uTime * 0.12);
  float f = sin(q.x * 2.0 + q.y * 1.5) * 0.5 + 0.5;
  float g = sin((q.x - q.y) * 3.0 - uTime * 0.2) * 0.5 + 0.5;
  float v = mix(f, g, 0.5);
  float ridge = pow(1.0 - abs(v * 2.0 - 1.0), 7.0); // sharp chrome highlights
  vec3 col = vec3(0.02) + vec3(0.9) * ridge * 0.42 + vec3(0.3) * pow(v, 4.0) * 0.18;
  col += vec3(0.7) * exp(-d * 3.5) * 0.10; // cursor glint
  col *= smoothstep(1.25, 0.25, length(vUv - 0.5) * 1.5); // darken the edges
  gl_FragColor = vec4(col, 1.0);
}`;

function LiquidPlane() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const eased = useRef({ x: 0.5, y: 0.5 });
  useFrame((state, dt) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    eased.current.x = THREE.MathUtils.damp(eased.current.x, mouse.x * 0.5 + 0.5, 4, dt);
    eased.current.y = THREE.MathUtils.damp(eased.current.y, mouse.y * 0.5 + 0.5, 4, dt);
    u.uTime.value = state.clock.elapsedTime;
    u.uMouse.value.set(eased.current.x, eased.current.y);
    u.uRes.value.set(state.size.width, state.size.height);
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={liquidVert}
        fragmentShader={liquidFrag}
        depthWrite={false}
        uniforms={{
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uRes: { value: new THREE.Vector2(1, 1) },
        }}
      />
    </mesh>
  );
}

export function LiquidMetal({ fallback }: { fallback: ReactNode }) {
  return (
    <SafeCanvas fallback={fallback} camera={{ position: [0, 0, 6], fov: 35 }}>
      <LiquidPlane />
    </SafeCanvas>
  );
}

/* ------------------------- CHROME FIGURE (CONTACT) ------------------------- */
function FigureRig() {
  const outer = useRef<THREE.Group>(null);
  // Original silver form built in code: a flowing spine, arms and head, one shared chrome material.
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e4e7ee", metalness: 1, roughness: 0.18, envMapIntensity: 2.4 }), []);
  const parts = useMemo(() => {
    const limb = (pts: [number, number, number][], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 64, r, 16, false);
    return {
      spine: limb([[0, -1.5, 0], [0.32, -0.7, 0.12], [-0.22, 0.1, -0.06], [0.18, 0.8, 0.08], [0, 1.25, 0]], 0.17),
      armL: limb([[0.05, 0.9, 0], [0.55, 0.75, 0.2], [0.95, 0.35, 0.45], [1.2, 0.05, 0.6]], 0.085),
      armR: limb([[-0.05, 0.9, 0], [-0.55, 0.75, -0.2], [-0.95, 0.35, -0.45], [-1.2, 0.05, -0.6]], 0.085),
      legL: limb([[0, -1.5, 0], [0.22, -2.4, 0.15], [0.35, -3.1, 0.1]], 0.12),
      legR: limb([[0, -1.5, 0], [-0.22, -2.4, -0.15], [-0.35, -3.1, -0.1]], 0.12),
    };
  }, []);
  useFrame((s, dt) => {
    if (!outer.current) return;
    const t = s.clock.elapsedTime;
    outer.current.rotation.y = THREE.MathUtils.damp(outer.current.rotation.y, mouse.x * 0.6 + Math.sin(t * 0.4) * 0.3, 3, dt);
    outer.current.position.y = Math.sin(t * 0.9) * 0.06;
    outer.current.rotation.z = Math.sin(t * 0.7) * 0.04;
  });
  return (
    <group ref={outer} scale={0.85} position={[0, 0.5, 0]}>
      <mesh geometry={parts.spine} material={mat} />
      <mesh geometry={parts.armL} material={mat} />
      <mesh geometry={parts.armR} material={mat} />
      <mesh geometry={parts.legL} material={mat} />
      <mesh geometry={parts.legR} material={mat} />
      <mesh position={[0, 1.6, 0]} material={mat}><sphereGeometry args={[0.3, 40, 40]} /></mesh>
    </group>
  );
}
export function FigureStage({ fallback }: { fallback: ReactNode }) {
  return (
    <SafeCanvas fallback={fallback} camera={{ position: [0, 0.2, 12], fov: 30 }}>
      <StudioEnv />
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 3, 5]} intensity={2.4} color="#ffffff" />
      <pointLight position={[-3, 2, 2]} intensity={40} color="#cfd8ff" />
      <pointLight position={[3, -1, 2]} intensity={18} color="#ffffff" />
      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.35}>
        <FigureRig />
      </Float>
      <Sparkles count={40} scale={[8, 5, 4]} size={1.8} speed={0.2} opacity={0.5} />
    </SafeCanvas>
  );
}

/* ----------------------- STUDIO MODEL INSTALLATION ----------------------- */
export function ModelStage({ id, variant, fallback }: { id: keyof typeof models; variant: Variant; fallback: ReactNode }) {
  return (
    <SafeCanvas fallback={fallback} camera={{ position: [0, 0.2, 6.4], fov: 34 }}>
      <StudioEnv />
      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.35}>
        <Model key={id} url={models[id]} variant={variant} height={id === "horse" ? 2.6 : 3.4} play={id === "horse"} rotationY={id === "horse" ? -0.5 : 0} />
      </Float>
      <Sparkles count={40} scale={[8, 5, 4]} size={1.8} speed={0.2} opacity={0.5} />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={1.4} minPolarAngle={Math.PI * 0.35} maxPolarAngle={Math.PI * 0.65} />
    </SafeCanvas>
  );
}

useGLTF.preload(models.bust);
