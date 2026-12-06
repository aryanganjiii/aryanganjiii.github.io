import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import type { ProductScreen } from "../data";

function createRoundedShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createRoundedPlaneGeometry(width: number, height: number, radius: number) {
  const shape = createRoundedShape(width, height, radius);
  const geometry = new THREE.ShapeGeometry(shape, 18);
  const pos = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < pos.count; i += 1) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uv.setXY(i, (px + width / 2) / width, (py + height / 2) / height);
  }
  uv.needsUpdate = true;
  return geometry;
}

function createRoundedExtrudeGeometry(width: number, height: number, depth: number, radius: number, bevel = 0.014) {
  const shape = createRoundedShape(width, height, radius);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geometry.center();
  return geometry;
}

function createKeyboardTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#c4cad6";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle speaker grilles
    ctx.fillStyle = "rgba(35, 42, 56, 0.25)";
    for (let sx = 24; sx < 52; sx += 5) {
      for (let sy = 44; sy < 192; sy += 6) {
        ctx.fillRect(sx, sy, 2, 2);
        ctx.fillRect(canvas.width - sx - 2, sy, 2, 2);
      }
    }

    // Recessed keyboard deck
    ctx.fillStyle = "#171a22";
    ctx.beginPath();
    ctx.roundRect(66, 36, 380, 168, 12);
    ctx.fill();

    // Key rows
    ctx.fillStyle = "#262a36";
    const rows = [14, 14, 13, 12, 10, 8];
    rows.forEach((cols, rowIdx) => {
      const y = 48 + rowIdx * 25;
      const totalW = 356;
      const gap = 4;
      const keyW = (totalW - gap * (cols - 1)) / cols;
      for (let c = 0; c < cols; c += 1) {
        const x = 78 + c * (keyW + gap);
        ctx.beginPath();
        ctx.roundRect(x, y, keyW, rowIdx === 0 ? 15 : 19, 3);
        ctx.fill();
      }
    });

    // Trackpad
    ctx.fillStyle = "#b7becb";
    ctx.strokeStyle = "rgba(40, 48, 66, 0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(172, 220, 168, 98, 10);
    ctx.fill();
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    gradient.addColorStop(0, "rgba(15, 21, 38, 0.34)");
    gradient.addColorStop(0.55, "rgba(15, 21, 38, 0.14)");
    gradient.addColorStop(1, "rgba(15, 21, 38, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

type ScreenTextureState = {
  texture: THREE.Texture | null;
  visibleRatioY: number;
};

function useScreenTexture(src: string, screenAspect: number) {
  const { gl } = useThree();
  const [state, setState] = useState<ScreenTextureState>({ texture: null, visibleRatioY: 1 });

  useEffect(() => {
    let active = true;
    let loadedTexture: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      src,
      (texture) => {
        if (!active) {
          texture.dispose();
          return;
        }
        loadedTexture = texture;
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 8);
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;

        const img = texture.image as { width?: number; height?: number } | undefined;
        const imgW = img?.width ?? 1;
        const imgH = img?.height ?? 1;
        const imgAspect = imgW / imgH;

        let visibleRatioY = 1;
        if (imgAspect < screenAspect * 0.96) {
          // Image is taller than the device screen: fit width 100%, top-align for clean vertical pan
          visibleRatioY = Math.min(1, imgAspect / screenAspect);
          texture.repeat.set(1, visibleRatioY);
          texture.offset.set(0, 1 - visibleRatioY);
        } else if (imgAspect > screenAspect * 1.04) {
          // Image is slightly wider than the screen: cover cleanly centered horizontally
          const visibleRatioX = screenAspect / imgAspect;
          texture.repeat.set(visibleRatioX, 1);
          texture.offset.set((1 - visibleRatioX) / 2, 0);
        } else {
          texture.repeat.set(1, 1);
          texture.offset.set(0, 0);
        }

        texture.needsUpdate = true;
        setState({ texture, visibleRatioY });
      },
      undefined,
      () => {
        if (active) setState({ texture: null, visibleRatioY: 1 });
      },
    );

    return () => {
      active = false;
      if (loadedTexture) {
        loadedTexture.dispose();
      }
    };
  }, [gl, screenAspect, src]);

  return state;
}

export function SoftStageShadow({ position = [0, -1.26, 0], scale = [3.6, 2.2, 1] }: { position?: [number, number, number]; scale?: [number, number, number] }) {
  const texture = useMemo(() => createShadowTexture(), []);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} scale={scale}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} opacity={0.78} />
    </mesh>
  );
}

export function MacBook3D({
  screen,
  scrollRef,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}: {
  screen: ProductScreen;
  scrollRef: MutableRefObject<number>;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  const lidRef = useRef<THREE.Group>(null);
  const screenW = 2.66;
  const screenH = 1.6625;
  const screenAspect = screenW / screenH;
  const { texture } = useScreenTexture(screen.src, screenAspect);

  const geometries = useMemo(() => {
    const base = createRoundedExtrudeGeometry(2.86, 1.92, 0.054, 0.12, 0.012);
    const lidShell = createRoundedExtrudeGeometry(2.86, 1.84, 0.036, 0.1, 0.01);
    const bezel = createRoundedPlaneGeometry(2.77, 1.76, 0.072);
    const screenPlane = createRoundedPlaneGeometry(screenW, screenH, 0.045);
    const deck = createRoundedPlaneGeometry(2.76, 1.82, 0.085);
    return { base, lidShell, bezel, screenPlane, deck };
  }, []);

  const keyboardTex = useMemo(() => createKeyboardTexture(), []);

  useEffect(() => {
    return () => {
      geometries.base.dispose();
      geometries.lidShell.dispose();
      geometries.bezel.dispose();
      geometries.screenPlane.dispose();
      geometries.deck.dispose();
      keyboardTex.dispose();
    };
  }, [geometries, keyboardTex]);

  useFrame((_, delta) => {
    if (!lidRef.current) return;
    // Hinge opens smoothly as section enters view and scrolls through center
    const p = scrollRef.current;
    const openAngle = THREE.MathUtils.lerp(-0.42, -0.05, THREE.MathUtils.smoothstep(p, 0.05, 0.65));
    lidRef.current.rotation.x = THREE.MathUtils.damp(lidRef.current.rotation.x, openAngle, 5.5, delta);
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Unibody aluminum base */}
      <mesh geometry={geometries.base} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <meshPhysicalMaterial
          color="#ccd2de"
          metalness={0.82}
          roughness={0.26}
          clearcoat={0.35}
          clearcoatRoughness={0.28}
        />
      </mesh>

      {/* Keyboard + trackpad deck */}
      <mesh geometry={geometries.deck} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0.01]}>
        <meshStandardMaterial map={keyboardTex} metalness={0.25} roughness={0.62} />
      </mesh>

      {/* Front thumb notch accent */}
      <mesh position={[0, 0.012, 0.962]}>
        <boxGeometry args={[0.42, 0.018, 0.02]} />
        <meshStandardMaterial color="#8b92a3" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Dark hinge bar */}
      <mesh position={[0, 0.045, -0.92]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.028, 0.028, 2.08, 16]} />
        <meshStandardMaterial color="#181b22" metalness={0.45} roughness={0.5} />
      </mesh>

      {/* Hinged Display Assembly */}
      <group ref={lidRef} position={[0, 0.05, -0.93]} rotation={[-0.24, 0, 0]}>
        {/* Outer aluminum shell */}
        <mesh geometry={geometries.lidShell} position={[0, 0.935, 0]}>
          <meshPhysicalMaterial
            color="#cfd5e2"
            metalness={0.84}
            roughness={0.24}
            clearcoat={0.4}
            clearcoatRoughness={0.22}
          />
        </mesh>

        {/* Front glossy black bezel */}
        <mesh geometry={geometries.bezel} position={[0, 0.935, 0.03]}>
          <meshStandardMaterial color="#090b10" metalness={0.18} roughness={0.22} />
        </mesh>

        {/* Live product screen */}
        <mesh geometry={geometries.screenPlane} position={[0, 0.932, 0.034]}>
          {texture ? (
            <meshBasicMaterial map={texture} toneMapped={false} />
          ) : (
            <meshStandardMaterial color={screen.theme === "dark" ? "#111018" : "#eef2f8"} />
          )}
        </mesh>

        {/* Subtle glass sheen overlay */}
        <mesh geometry={geometries.screenPlane} position={[0, 0.932, 0.037]}>
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.045}
            roughness={0.06}
            metalness={0.1}
            clearcoat={1}
            depthWrite={false}
          />
        </mesh>

        {/* Camera notch */}
        <mesh position={[0, 1.745, 0.038]}>
          <boxGeometry args={[0.28, 0.056, 0.004]} />
          <meshBasicMaterial color="#06070a" />
        </mesh>
      </group>
    </group>
  );
}

export function IPhone3D({
  screen,
  scrollRef,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  panOffset = 0,
}: {
  screen: ProductScreen;
  scrollRef: MutableRefObject<number>;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  panOffset?: number;
}) {
  const screenW = 0.955;
  const screenH = 2.02;
  const screenAspect = screenW / screenH;
  const { texture, visibleRatioY } = useScreenTexture(screen.src, screenAspect);
  const currentPan = useRef(0);

  const geometries = useMemo(() => {
    const body = createRoundedExtrudeGeometry(1.06, 2.16, 0.088, 0.175, 0.015);
    const bezel = createRoundedPlaneGeometry(1.01, 2.1, 0.155);
    const screenPlane = createRoundedPlaneGeometry(screenW, screenH, 0.132);
    const island = createRoundedPlaneGeometry(0.24, 0.058, 0.029);
    const cameraBump = createRoundedExtrudeGeometry(0.41, 0.41, 0.024, 0.095, 0.008);
    return { body, bezel, screenPlane, island, cameraBump };
  }, []);

  useEffect(() => {
    return () => {
      geometries.body.dispose();
      geometries.bezel.dispose();
      geometries.screenPlane.dispose();
      geometries.island.dispose();
      geometries.cameraBump.dispose();
    };
  }, [geometries]);

  useFrame((_, delta) => {
    if (!texture || !screen.scrollPan || visibleRatioY >= 0.98) return;
    // Smoothly scroll tall UI captures downward as user scrolls past the showcase
    const scrollProgress = THREE.MathUtils.clamp((scrollRef.current - 0.12) / 0.78, 0, 1);
    const maxPan = Math.min(0.62, 1 - visibleRatioY);
    const targetPan = THREE.MathUtils.clamp(scrollProgress * maxPan + panOffset, 0, 1 - visibleRatioY);
    currentPan.current = THREE.MathUtils.damp(currentPan.current, targetPan, 4.5, delta);
    texture.offset.y = 1 - visibleRatioY - currentPan.current;
  });

  const isDark = screen.theme === "dark";
  const frameColor = isDark ? "#3b4254" : "#c6cddb";

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Titanium chassis */}
      <mesh geometry={geometries.body}>
        <meshPhysicalMaterial
          color={frameColor}
          metalness={0.86}
          roughness={0.22}
          clearcoat={0.45}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Side buttons for authentic 3D silhouette */}
      <mesh position={[0.548, 0.24, 0]}>
        <boxGeometry args={[0.016, 0.26, 0.03]} />
        <meshStandardMaterial color={frameColor} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.548, 0.36, 0]}>
        <boxGeometry args={[0.016, 0.15, 0.03]} />
        <meshStandardMaterial color={frameColor} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.548, 0.16, 0]}>
        <boxGeometry args={[0.016, 0.15, 0.03]} />
        <meshStandardMaterial color={frameColor} metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Rear camera module (visible when rotated past edge) */}
      <mesh geometry={geometries.cameraBump} position={[0.2, 0.72, -0.064]}>
        <meshPhysicalMaterial color={isDark ? "#242836" : "#b8c0cf"} metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Front glossy bezel */}
      <mesh geometry={geometries.bezel} position={[0, 0, 0.061]}>
        <meshStandardMaterial color="#090b10" metalness={0.18} roughness={0.2} />
      </mesh>

      {/* Live UI screenshot */}
      <mesh geometry={geometries.screenPlane} position={[0, 0, 0.065]}>
        {texture ? (
          <meshBasicMaterial map={texture} toneMapped={false} />
        ) : (
          <meshStandardMaterial color={isDark ? "#12101a" : "#f2f5fa"} />
        )}
      </mesh>

      {/* Specular glass reflection sheen */}
      <mesh geometry={geometries.screenPlane} position={[0, 0, 0.068]}>
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.05}
          roughness={0.05}
          metalness={0.12}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>

      {/* Dynamic Island (skipped if screenshot already captures an iOS status bar) */}
      {!screen.hasBuiltInStatusBar && (
        <mesh geometry={geometries.island} position={[0, 0.93, 0.071]}>
          <meshBasicMaterial color="#06070a" />
        </mesh>
      )}
    </group>
  );
}
