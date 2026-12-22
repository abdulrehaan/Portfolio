import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 150;
const LINK_DISTANCE = 1.35;
const CYAN = new THREE.Color("#22d3ee");
const VIOLET = new THREE.Color("#a855f7");

/** Soft round sprite so points render as glowing dots instead of squares. */
function makeDotTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.85)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function Network() {
  const group = useRef<THREE.Group>(null);
  const pointsMat = useRef<THREE.PointsMaterial>(null);

  const { positions, colors, linePositions, lineColors, texture } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    // Random points in a flattened sphere, like a brain-shaped cloud
    while (nodes.length < NODE_COUNT) {
      const v = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1);
      if (v.length() > 1) continue;
      nodes.push(v.multiply(new THREE.Vector3(4.2, 2.6, 2.4)));
    }

    const positions = new Float32Array(NODE_COUNT * 3);
    const colors = new Float32Array(NODE_COUNT * 3);
    const c = new THREE.Color();
    nodes.forEach((n, i) => {
      n.toArray(positions, i * 3);
      c.copy(CYAN).lerp(VIOLET, (n.x + 4.2) / 8.4);
      c.toArray(colors, i * 3);
    });

    const lp: number[] = [];
    const lc: number[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (nodes[i].distanceTo(nodes[j]) < LINK_DISTANCE) {
          lp.push(...nodes[i].toArray(), ...nodes[j].toArray());
          lc.push(colors[i * 3], colors[i * 3 + 1], colors[i * 3 + 2]);
          lc.push(colors[j * 3], colors[j * 3 + 1], colors[j * 3 + 2]);
        }
      }
    }
    return {
      positions,
      colors,
      linePositions: new Float32Array(lp),
      lineColors: new Float32Array(lc),
      texture: makeDotTexture(),
    };
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    // Slow spin plus a gentle tilt toward the pointer
    g.rotation.y += delta * 0.06;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * 0.25, 0.04);
    g.position.x = THREE.MathUtils.lerp(g.position.x, state.pointer.x * 0.4, 0.04);
    if (pointsMat.current) {
      // "Firing" pulse on node size
      pointsMat.current.size = 0.11 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
    }
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={pointsMat}
          size={0.11}
          map={texture}
          vertexColors
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[lineColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

export default function NeuralScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 55 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <Network />
    </Canvas>
  );
}
