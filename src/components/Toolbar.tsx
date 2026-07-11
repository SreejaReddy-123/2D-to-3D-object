interface ToolbarProps {
  onFold: () => void;
  onUnfold: () => void;
}

export default function Toolbar({
  onFold,
  onUnfold,
}: ToolbarProps) {
  return (
    <div className="toolbar">
      <div className="title">
        2D Dieline to 3D Box
      </div>

      <div className="button-group">
        <button
          className="btn btn-fold"
          onClick={onFold}
        >
          Fold
        </button>

        <button
          className="btn btn-unfold"
          onClick={onUnfold}
        >
          Unfold
        </button>
      </div>
    </div>
  );
}