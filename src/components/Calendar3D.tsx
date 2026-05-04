import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { createCardTexture } from './TextureGenerator';
import { paperMaterialOnBeforeCompile } from './PaperShader';

const PAGE_COUNT = 31; // Simulate thickness

// A single page
const PaperSheet = ({ position, number, isTop, onTear, tearingProgress }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  // Generate textures
  const map = useMemo(() => createCardTexture(number), [number]);
  
  const flapMap = useMemo(() => {
    const clone = map.clone();
    // Crop height to roughly 50% underneath the middle fold line
    clone.repeat.set(1, 0.5);
    clone.offset.set(0, 0); 
    clone.needsUpdate = true;
    return clone;
  }, [map]);

  // Update shader uniforms
  useFrame(() => {
    if (materialRef.current && materialRef.current.userData.shader) {
      materialRef.current.userData.shader.uniforms.uPeel.value = tearingProgress;
    }
  });

  return (
    <group position={position}>
      {/* Main peeling sheet */}
      <mesh 
        ref={meshRef} 
        castShadow 
        receiveShadow
        onClick={(e) => {
          e.stopPropagation();
          if (isTop) onTear();
        }}
      >
        <planeGeometry args={[2.2, 3.2, 32, 32]} />
        <meshStandardMaterial 
          ref={materialRef}
          map={map}
          transparent
          alphaTest={0.5}
          side={THREE.DoubleSide}
          roughness={0.6}
          metalness={0.1}
          onBeforeCompile={(shader) => {
            materialRef.current.userData.shader = shader;
            paperMaterialOnBeforeCompile(shader);
          }}
        />
      </mesh>
      
      {/* Flap: A sub-mesh showing just the portion below the fold line */}
      {isTop && tearingProgress === 0 && (
         <mesh position={[0, -0.8, 0.04]} castShadow receiveShadow>
            <planeGeometry args={[2.2, 1.6, 16, 16]} />
            <meshStandardMaterial 
              map={flapMap} 
              transparent 
              alphaTest={0.5}
              roughness={0.4}
              side={THREE.DoubleSide}
              onBeforeCompile={(shader) => {
                  // A static bend outward for the flap
                  shader.vertexShader = shader.vertexShader.replace(
                    '#include <begin_vertex>',
                    `
                    vec3 transformed = vec3( position );
                    // Local Y goes from -0.8 to +0.8 local
                    // We want the bottom edge to curl outward
                    float h = (position.y + 0.8) / 1.6; // 0 at bottom, 1 at top
                    transformed.z += pow((1.0 - h), 2.0) * 0.45; // Bottom pops out significantly
                    transformed.y += pow((1.0 - h), 2.0) * 0.15; // Bottom curls up
                    `
                  );
                  // Approximate normal correction
                  shader.vertexShader = shader.vertexShader.replace(
                    '#include <beginnormal_vertex>',
                    `
                    vec3 objectNormal = vec3( normal );
                    float hNormal = (position.y + 0.8) / 1.6; 
                    float angle = (1.0 - hNormal) * 0.5;
                    float s = sin(angle);
                    float c = cos(angle);
                    vec3 n = objectNormal;
                    objectNormal.y = n.y * c - n.z * s;
                    objectNormal.z = n.y * s + n.z * c;
                    `
                  );
              }}
            />
         </mesh>
      )}
    </group>
  );
};

// Represents a stack for one calendar digit column
const CalendarStack = ({ position, value, isStatic = false, scale = 1 }) => {
  const [tearing, setTearing] = useState(false);
  const [peelProgress, setPeelProgress] = useState(0);
  const [pages, setPages] = useState([value]);

  // Sync with external value
  useEffect(() => {
    if (isStatic) {
      setPages([value]);
      return;
    }
    if (value !== pages[0]) {
      // If we are already tearing, we might want to skip or queue, 
      // but for simplicity, we just jump to the next one if it's too fast.
      setPages([pages[0], value]);
      setTearing(true);
      setPeelProgress(0);
    }
  }, [value, isStatic]);

  useFrame((state, delta) => {
    if (tearing && !isStatic) {
      setPeelProgress((p) => {
        // Faster animation for time updates
        const speed = 1.0 + Math.pow(Math.min(p, 1), 3) * 8.0;
        return p + delta * speed;
      });
    }
  });

  useEffect(() => {
    if (peelProgress > 1) {
       setTearing(false);
       setPeelProgress(0);
       setPages([value]); // Keep only the new value
    }
  }, [peelProgress, value]);

  const handleTear = () => {
    // Manual tear still possible if desired, but here it's mostly auto
    if (!tearing && !isStatic) {
      setTearing(true);
      setPeelProgress(0);
    }
  };

  return (
    <group position={position} scale={scale}>
      {pages.map((digit, index) => {
        const isTop = index === 0;
        const zPos = -index * 0.05; 
        
        return (
          <PaperSheet 
            key={`${digit}-${index}`} 
            position={[0, 0, zPos]} 
            number={digit} 
            isTop={isTop} 
            tearingProgress={isTop && tearing ? peelProgress : 0}
            onTear={handleTear} 
          />
        );
      })}
    </group>
  );
};

function ResponsiveGroup({ children }) {
  const { viewport } = useThree();
  // Aggressive scaling for any screen size, including smartwatches
  const scale = Math.min(viewport.width / 15, viewport.height / 14);
  const finalScale = scale > 1.2 ? 1.2 : scale; // No lower bound to support tiny screens
  const group = useRef<THREE.Group>(null);
  
  return (
    <group ref={group} scale={finalScale} position={[0, 0, 0]}>
      {children}
    </group>
  );
}

export const Calendar3D = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format date/time
  const dd = now.getDate().toString().padStart(2, '0');
  const mm = (now.getMonth() + 1).toString().padStart(2, '0');
  const yyyy = now.getFullYear().toString();
  const hh = now.getHours().toString().padStart(2, '0');
  const min = now.getMinutes().toString().padStart(2, '0');
  const ss = now.getSeconds().toString().padStart(2, '0');

  return (
    <Canvas 
       shadows 
       camera={{ position: [0, 0, 16.0], fov: 30 }} 
       className="cursor-pointer"
       style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
       gl={{ antialias: true }}
    >
      <ambientLight intensity={0.9} color="#ffffff" />
      <directionalLight position={[2, 10, 5]} intensity={1.5} castShadow shadow-bias={-0.001} shadow-mapSize={[2048, 2048]} />
      <directionalLight position={[-4, 2, 10]} intensity={0.4} />
      
      <Environment preset="city" />
      
      <ResponsiveGroup>
         {/* Row 1: HH:MM:SS (Y=4.2) */}
         <group position={[0, 4.2, 0]}>
            <CalendarStack position={[-4.125, 0, 0]} value={hh} scale={1.25} />
            <CalendarStack position={[-2.0625, 0, 0]} value=":" isStatic scale={0.625} />
            <CalendarStack position={[0, 0, 0]} value={min} scale={1.25} />
            <CalendarStack position={[2.0625, 0, 0]} value=":" isStatic scale={0.625} />
            <CalendarStack position={[4.125, 0, 0]} value={ss} scale={1.25} />
         </group>

         {/* Row 2: MM-DD (Y=0) */}
         <group position={[0, 0, 0]}>
            <CalendarStack position={[-4.4, 0, 0]} value={mm[0]} />
            <CalendarStack position={[-2.2, 0, 0]} value={mm[1]} />
            <CalendarStack position={[0, 0, 0]} value="-" isStatic />
            <CalendarStack position={[2.2, 0, 0]} value={dd[0]} />
            <CalendarStack position={[4.4, 0, 0]} value={dd[1]} />
         </group>

         {/* Row 3: YYYY (Y=-4.2) */}
         <group position={[0, -4.2, 0]}>
            <CalendarStack position={[-4.125, 0, 0]} value={yyyy[0]} scale={1.25} />
            <CalendarStack position={[-1.375, 0, 0]} value={yyyy[1]} scale={1.25} />
            <CalendarStack position={[1.375, 0, 0]} value={yyyy[2]} scale={1.25} />
            <CalendarStack position={[4.125, 0, 0]} value={yyyy[3]} scale={1.25} />
         </group>
      </ResponsiveGroup>

      <ContactShadows position={[0, -7, 0]} opacity={0.4} scale={50} blur={2.5} far={10} color="#111827" />
    </Canvas>
  );
};
