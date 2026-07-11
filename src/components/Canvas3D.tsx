import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Box3D from "./Box3D";

interface Props {
  fold: number;
}

export default function Canvas3D({
  fold,
}: Props) {
  return (
    <Canvas
      camera={{
        position: [5, 4, 7],
        fov: 40,
      }}
    >
      <color attach="background" args={["#222"]} />

      <ambientLight intensity={1.2} />

      <directionalLight
        position={[5, 6, 6]}
        intensity={2}
      />

      <directionalLight
        position={[-5, -5, 5]}
        intensity={0.8}
      />

      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={12}
      />

      <Box3D
        fold={fold}
      />
    </Canvas>
  );
}