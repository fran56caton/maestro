import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Universe } from "./Universe";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function CameraController() {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 50));

  useFrame(() => {
    // Scroll progress maps to camera Z position
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? scrollY / maxScroll : 0;

    // Moving camera deep into the universe
    targetPos.current.set(0, 0, 50 - progress * 100);
    
    camera.position.lerp(targetPos.current, 0.05);
    camera.lookAt(0, 0, -100);
  });

  return null;
}

export function CanvasContainer() {
  return (
    <Canvas
      camera={{ position: [0, 0, 50], fov: 60 }}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#000000"]} />
      
      <Suspense fallback={null}>
        <Universe />
      </Suspense>

      <CameraController />

      {/* Post Processing for Cinematic Bloom */}
      <EffectComposer>
        <Bloom 
          luminanceThreshold={0.2} 
          mipmapBlur 
          intensity={1.5} 
          radius={0.8}
        />
      </EffectComposer>
    </Canvas>
  );
}
