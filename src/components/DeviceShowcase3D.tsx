import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import type { ProductScreen, ProjectShowcase } from "../data";
import { IPhone3D, MacBook3D, SoftStageShadow } from "./DeviceModels3D";

function ScrollRig({
  showcase,
  desktopScreen,
  mobileScreens,
  scrollRef,
  interactive,
  reversed,
}: {
  showcase: ProjectShowcase;
  desktopScreen?: ProductScreen;
  mobileScreens: ProductScreen[];
  scrollRef: MutableRefObject<number>;
  interactive: boolean;
  reversed: boolean;
}) {
  const { viewport } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const primaryRef = useRef<THREE.Group>(null);
  const secondaryRef = useRef<THREE.Group>(null);

  // Dynamically fit 3D hardware inside narrow cards (e.g. 408px Hero / 514px Home) with zero edge clipping
  const requiredWidth = showcase.layout === "macbook-iphone" ? 4.45 : 3.05;
  const requiredHeight = showcase.layout === "macbook-iphone" ? 2.7 : 2.85;
  const fitScale = Math.min(
    1.04,
    (viewport.width * 0.88) / requiredWidth,
    (viewport.height * 0.9) / requiredHeight,
  );

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.getElapsedTime();
    const p = scrollRef.current; // 0 (entering bottom) -> 0.5 (center) -> 1 (exiting top)
    const centered = (p - 0.5) * 2; // -1 .. +1
    const dir = reversed ? -1 : 1;

    if (rootRef.current) {
      const targetRotY = centered * 0.34 * dir + pointer.x * (interactive ? 0.22 : 0.14);
      const targetRotX = 0.08 - centered * 0.12 - pointer.y * (interactive ? 0.14 : 0.09);
      const targetY = -centered * 0.12 + Math.sin(t * 0.8) * 0.032;

      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRotY, 5, delta);
      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRotX, 5, delta);
      rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, targetY, 5, delta);
    }

    if (showcase.layout === "macbook-iphone") {
      if (primaryRef.current) {
        const targetMacRotY = (0.14 - centered * 0.08) * dir;
        primaryRef.current.rotation.y = THREE.MathUtils.damp(primaryRef.current.rotation.y, targetMacRotY, 4.5, delta);
      }
      if (secondaryRef.current) {
        // Foreground iPhone glides with parallax depth relative to MacBook
        const targetPhoneY = -0.06 + centered * 0.16 + Math.sin(t * 1.05 + 0.8) * 0.035;
        const targetPhoneZ = 0.64 + (1 - Math.abs(centered)) * 0.12;
        const targetPhoneRotY = (-0.28 + centered * 0.16) * dir;
        secondaryRef.current.position.y = THREE.MathUtils.damp(secondaryRef.current.position.y, targetPhoneY, 5, delta);
        secondaryRef.current.position.z = THREE.MathUtils.damp(secondaryRef.current.position.z, targetPhoneZ, 5, delta);
        secondaryRef.current.rotation.y = THREE.MathUtils.damp(secondaryRef.current.rotation.y, targetPhoneRotY, 5, delta);
      }
    } else if (showcase.layout === "dual-iphone") {
      if (primaryRef.current) {
        const targetY = 0.04 + centered * 0.14 + Math.sin(t * 0.9) * 0.03;
        const targetRotY = (0.22 - centered * 0.14) * dir;
        primaryRef.current.position.y = THREE.MathUtils.damp(primaryRef.current.position.y, targetY, 5, delta);
        primaryRef.current.rotation.y = THREE.MathUtils.damp(primaryRef.current.rotation.y, targetRotY, 5, delta);
      }
      if (secondaryRef.current) {
        const targetY = -0.08 - centered * 0.14 + Math.sin(t * 0.9 + 1.4) * 0.03;
        const targetRotY = (-0.26 + centered * 0.16) * dir;
        const targetX = (0.68 + (1 - Math.abs(centered)) * 0.08) * dir;
        secondaryRef.current.position.y = THREE.MathUtils.damp(secondaryRef.current.position.y, targetY, 5, delta);
        secondaryRef.current.position.x = THREE.MathUtils.damp(secondaryRef.current.position.x, targetX, 5, delta);
        secondaryRef.current.rotation.y = THREE.MathUtils.damp(secondaryRef.current.rotation.y, targetRotY, 5, delta);
      }
    }
  });

  if (showcase.layout === "macbook-iphone" && desktopScreen) {
    const phoneScreen = mobileScreens[0];
    const dir = reversed ? -1 : 1;
    return (
      <group ref={rootRef} position={[0, -0.06, 0]} scale={fitScale}>
        <group ref={primaryRef} position={[-0.36 * dir, -0.52, -0.18]} rotation={[0.04, 0.14 * dir, 0]}>
          <MacBook3D screen={desktopScreen} scrollRef={scrollRef} scale={0.96} />
        </group>
        {phoneScreen && (
          <group ref={secondaryRef} position={[1.24 * dir, -0.04, 0.64]} rotation={[0.02, -0.26 * dir, 0.025 * dir]}>
            <IPhone3D screen={phoneScreen} scrollRef={scrollRef} scale={0.82} />
          </group>
        )}
        <SoftStageShadow position={[0.1 * dir, -1.24, 0.12]} scale={[4.4, 2.5, 1]} />
      </group>
    );
  }

  const primaryPhone = mobileScreens[0];
  const secondaryPhone = mobileScreens[1];
  const dir = reversed ? -1 : 1;

  return (
    <group ref={rootRef} position={[0, 0, 0]} scale={fitScale}>
      {primaryPhone && (
        <group ref={primaryRef} position={[-0.6 * dir, 0.04, 0.34]} rotation={[0.02, 0.2 * dir, -0.02 * dir]}>
          <IPhone3D screen={primaryPhone} scrollRef={scrollRef} scale={1.06} />
        </group>
      )}
      {secondaryPhone && (
        <group ref={secondaryRef} position={[0.68 * dir, -0.08, -0.22]} rotation={[0.04, -0.24 * dir, 0.03 * dir]}>
          <IPhone3D screen={secondaryPhone} scrollRef={scrollRef} scale={0.96} panOffset={0.08} />
        </group>
      )}
      <SoftStageShadow position={[0, -1.36, 0]} scale={[3.4, 2.0, 1]} />
    </group>
  );
}

export function DeviceShowcase3D({
  showcase,
  desktopScreen,
  mobileScreens,
  scrollRef,
  inView,
  interactive = false,
  reversed = false,
}: {
  showcase: ProjectShowcase;
  desktopScreen?: ProductScreen;
  mobileScreens: ProductScreen[];
  scrollRef: MutableRefObject<number>;
  inView: boolean;
  interactive?: boolean;
  reversed?: boolean;
}) {
  const cameraZ = showcase.layout === "macbook-iphone" ? 5.1 : 4.55;

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={inView ? "always" : "never"}
      camera={{ position: [0, 0.22, cameraZ], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="device-showcase__canvas"
    >
      <hemisphereLight args={["#ffffff", "#cfd6e8", 1.15]} />
      <directionalLight position={[4.5, 6.2, 5.5]} intensity={1.75} color="#ffffff" />
      <directionalLight position={[-5, 2.5, 3.5]} intensity={0.9} color={showcase.accentHex} />
      <pointLight position={[2.8, -1.8, 3.2]} intensity={3.2} color={showcase.secondaryHex} />
      <Suspense fallback={null}>
        <ScrollRig
          showcase={showcase}
          desktopScreen={desktopScreen}
          mobileScreens={mobileScreens}
          scrollRef={scrollRef}
          interactive={interactive}
          reversed={reversed}
        />
      </Suspense>
    </Canvas>
  );
}
