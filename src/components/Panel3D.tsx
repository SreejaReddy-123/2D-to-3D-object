import { DoubleSide } from "three";

interface Props {
  width: number;
  height: number;
  color: string;
}

export default function Panel3D({
  width,
  height,
  color,
}: Props) {
  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial
        color={color}
        side={DoubleSide}
      />
    </mesh>
  );
}