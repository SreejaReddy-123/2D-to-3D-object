import Canvas2D from "./Canvas2D";
import Canvas3D from "./Canvas3D";
import Toolbar from "./Toolbar";

interface Props {
  foldAngle: number;
  onFold: () => void;
  onUnfold: () => void;
}

export default function Layout({
  foldAngle,
  onFold,
  onUnfold,
}: Props) {
  return (
  <div
    style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Toolbar
      onFold={onFold}
      onUnfold={onUnfold}
    />

    <div className="workspace">
      <div className="panel">
        <div className="panel-title">
          2D Dieline
        </div>

        <div className="canvas-container">
          <Canvas2D />
        </div>
      </div>

      <div className="panel">
        <div className="panel-title">
          3D Preview
        </div>

        <div className="canvas-container">
          <Canvas3D fold={foldAngle} />
        </div>
      </div>
    </div>
  </div>
);
}