import Panel3D from "./Panel3D";

interface Props {
  fold: number;
}

export default function Box3D({ fold }: Props) {
  const angle = (fold * Math.PI) / 180;

  return (
    <group>
      {/* FRONT */}
      <group>
        <Panel3D
          width={4}
          height={3}
          color="#D2B48C"
        />
      </group>

      {/* LEFT - Extends to the left (-X), so shift inner panel by -1 */}
      <group
        position={[-2, 0, 0]}
        rotation={[0, angle, 0]}
      >
        <group position={[-1, 0, 0]}>
          <Panel3D
            width={2}
            height={3}
            color="#b9925b"
          />
        </group>
      </group>

      {/* RIGHT - Extends to the right (+X), so shift inner panel by +1 */}
      <group
        position={[2, 0, 0]}
        rotation={[0, -angle, 0]}
      >
        <group position={[1, 0, 0]}>
          <Panel3D
            width={2}
            height={3}
            color="#e0c49d"
          />
        </group>

        {/* BACK - Hinges at the far edge of RIGHT panel (local X = 2) and extends further right (+X) by half its width (2) */}
        <group
          position={[2, 0, 0]}
          rotation={[0, -angle, 0]}
        >
          <group position={[2, 0, 0]}>
            <Panel3D
              width={4}
              height={3}
              color="#c6aa7b"
            />
          </group>
        </group>
      </group>

      {/* TOP - Extends upward (+Y), so shift inner panel by +1 */}
      <group
        position={[0, 1.5, 0]}
        rotation={[angle, 0, 0]}
      >
        <group position={[0, 1, 0]}>
          <Panel3D
            width={4}
            height={2}
            color="#d8bb92"
          />
        </group>
      </group>

      {/* BOTTOM - Extends downward (-Y), so shift inner panel by -1 */}
      <group
        position={[0, -1.5, 0]}
        rotation={[-angle, 0, 0]}
      >
        <group position={[0, -1, 0]}>
          <Panel3D
            width={4}
            height={2}
            color="#bea174"
          />
        </group>
      </group>
    </group>
  );
}