import { ChangeEvent } from "react";

interface UploadPanelProps {
  onFileSelected: (file: File | null) => void;
}

export default function UploadPanel({
  onFileSelected,
}: UploadPanelProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    onFileSelected(file);
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        left: 20,
        zIndex: 10,
        background: "#ffffff",
        padding: "12px",
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
      }}
    >
      <input
        type="file"
        accept=".svg,.png,.pdf"
        onChange={handleChange}
      />
    </div>
  );
}