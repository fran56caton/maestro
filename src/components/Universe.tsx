import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Stars, Sparkles, Html } from "@react-three/drei";
import * as THREE from "three";

export function Universe() {
  const groupRef = useRef<THREE.Group>(null);
  const scrollRef = useRef(0);
  const { pointer } = useThree();

  useFrame(() => {
    if (groupRef.current) {
      scrollRef.current = window.scrollY;
      const progress = scrollRef.current / (document.body.scrollHeight - window.innerHeight || 1);
      
      // Base rotation from scroll and time
      const targetRotationY = progress * Math.PI * 2 + window.performance.now() * 0.0001;
      const targetRotationX = Math.sin(window.performance.now() * 0.0001) * 0.1;

      // Mouse Parallax
      const mouseX = (pointer.x * Math.PI) / 10;
      const mouseY = (pointer.y * Math.PI) / 10;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY + mouseX, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX + mouseY, 0.05);
    }
  });

  const symbols = useMemo(() => ["π", "∞", "Σ", "∫", "√", "Δ", "λ", "E=mc²", "F=ma", "x²", "y²", "∇", "ħ"], []);

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} />
      
      {/* Deep space stars */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* Magic dust (Bloom catches this) */}
      <Sparkles count={2000} scale={100} size={2} speed={0.4} opacity={0.5} color="#ffffff" />
      <Sparkles count={500} scale={100} size={4} speed={0.2} opacity={0.8} color="#8ab4f8" />
      <Sparkles count={500} scale={100} size={4} speed={0.2} opacity={0.8} color="#f88aa8" />

      {symbols.map((sym, i) => {
        const radius = 20 + Math.random() * 40;
        const angle = (i / symbols.length) * Math.PI * 2;
        const y = (Math.random() - 0.5) * 40;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius - 20;

        return (
          <Float key={i} speed={2} rotationIntensity={2} floatIntensity={4} position={[x, y, z]}>
            <Html center transform sprite distanceFactor={15}>
              <div className="text-4xl font-mono text-white/50 blur-[1px] hover:blur-none hover:text-white transition-all duration-300 select-none drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                {sym}
              </div>
            </Html>
          </Float>
        );
      })}
    </group>
  );
}
