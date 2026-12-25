"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 38;
const PACKET_COUNT = 24;

function seededFloat(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

interface EdgePair {
  a: THREE.Vector3;
  b: THREE.Vector3;
  speed: number;
  offset: number;
}

function NeuralConstellation() {
  const groupRef = React.useRef<THREE.Group>(null);
  const coreRef = React.useRef<THREE.Mesh>(null);
  const packetPointsRef = React.useRef<THREE.Points>(null);

  const { nodePositions, lineGeometry, edges, initialPacketPositions } =
    React.useMemo(() => {
      const nodes: THREE.Vector3[] = [];
      for (let i = 0; i < NODE_COUNT; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const radius = 1.62 + (seededFloat(i + 1) - 0.5) * 0.72;
        nodes.push(
          new THREE.Vector3(
            radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.sin(phi) * Math.sin(theta),
            radius * Math.cos(phi)
          )
        );
      }

      const lineVerts: number[] = [];
      const edgeList: EdgePair[] = [];

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          if (a.distanceTo(b) < 1.48) {
            lineVerts.push(a.x, a.y, a.z, b.x, b.y, b.z);
            edgeList.push({
              a,
              b,
              speed: 0.24 + seededFloat(i * 31 + j) * 0.36,
              offset: seededFloat(i * 17 + j * 7),
            });
          }
        }
      }

      const lGeo = new THREE.BufferGeometry();
      lGeo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(lineVerts, 3)
      );

      const nArr = new Float32Array(nodes.length * 3);
      nodes.forEach((n, idx) => {
        nArr[idx * 3] = n.x;
        nArr[idx * 3 + 1] = n.y;
        nArr[idx * 3 + 2] = n.z;
      });

      const activeEdges = edgeList.slice(0, Math.min(PACKET_COUNT, edgeList.length));
      const pArr = new Float32Array(activeEdges.length * 3);

      return {
        nodePositions: nArr,
        lineGeometry: lGeo,
        edges: activeEdges,
        initialPacketPositions: pArr,
      };
    }, []);

  React.useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  const tempVec = React.useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.24 + Math.sin(t * 0.32) * 0.08,
        0.04
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.15,
        0.04
      );
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.08;
    }

    if (coreRef.current) {
      const s = 1 + Math.sin(t * 1.8) * 0.04;
      coreRef.current.scale.set(s, s, s);
      coreRef.current.rotation.y -= delta * 0.22;
      coreRef.current.rotation.x += delta * 0.12;
    }

    // Animate glowing data packets physically gliding along neural edges
    if (packetPointsRef.current) {
      const attr = packetPointsRef.current.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i]!;
        const progress = (t * edge.speed + edge.offset) % 1;
        tempVec.lerpVectors(edge.a, edge.b, progress);
        attr.setXYZ(i, tempVec.x, tempVec.y, tempVec.z);
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer geodesic wireframe shell */}
      <mesh>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial
          color="#9C7BFF"
          emissive="#5433BD"
          emissiveIntensity={0.55}
          wireframe
          transparent
          opacity={0.34}
        />
      </mesh>

      {/* Inner crystalline intelligence core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial
          color="#131624"
          emissive="#65D6FF"
          emissiveIntensity={0.32}
          roughness={0.22}
          metalness={0.85}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Precision orbital tracks */}
      <mesh rotation={[Math.PI / 2.55, 0.24, 0]}>
        <torusGeometry args={[2.18, 0.008, 8, 112]} />
        <meshBasicMaterial color="#9C7BFF" transparent opacity={0.36} />
      </mesh>
      <mesh rotation={[Math.PI / 1.82, -0.48, 0.36]}>
        <torusGeometry args={[2.46, 0.006, 8, 112]} />
        <meshBasicMaterial color="#65D6FF" transparent opacity={0.24} />
      </mesh>
      <mesh rotation={[0.4, 0.85, Math.PI / 3]}>
        <torusGeometry args={[1.82, 0.005, 8, 96]} />
        <meshBasicMaterial color="#F5F5FA" transparent opacity={0.14} />
      </mesh>

      {/* Interconnecting neural pathways */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#9C7BFF" transparent opacity={0.26} />
      </lineSegments>

      {/* Structural neural nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#F5F5FA"
          size={0.072}
          sizeAttenuation
          transparent
          opacity={0.92}
        />
      </points>

      {/* Flowing cyan data packets traveling along connections */}
      <points ref={packetPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[initialPacketPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#65D6FF"
          size={0.088}
          sizeAttenuation
          transparent
          opacity={0.96}
        />
      </points>
    </group>
  );
}

export function NeuralHeroScene() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.45], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[4, 3, 4]} intensity={2.4} color="#9C7BFF" />
        <pointLight position={[-4, -2, 3]} intensity={1.7} color="#65D6FF" />
        <pointLight position={[0, 4, -3]} intensity={1.1} color="#F5F5FA" />
        <NeuralConstellation />
      </Canvas>
    </div>
  );
}
