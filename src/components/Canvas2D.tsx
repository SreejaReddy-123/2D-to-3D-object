export default function Canvas2D() {
  const panelStyle = {
    border: "2px solid #333",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#fff",
    fontWeight: "bold",
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 4fr 2fr 4fr",
          gridTemplateRows: "2fr 3fr 2fr",
          gap: 2,
        }}
      >
        <div />

        <div style={panelStyle}>TOP</div>

        <div />

        <div />

        <div style={panelStyle}>LEFT</div>

        <div style={panelStyle}>FRONT</div>

        <div style={panelStyle}>RIGHT</div>

        <div style={panelStyle}>BACK</div>

        <div />

        <div style={panelStyle}>BOTTOM</div>

      </div>
    </div>
  );
}