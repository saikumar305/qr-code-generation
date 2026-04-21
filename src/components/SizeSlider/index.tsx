import "./styles.css";

export default function SizeSlider({ value, onChange }) {
  return (
    <div className="qr-field">
      <label className="qr-label">
        QR size
        <span className="slider-value">{value}px</span>
      </label>
      <input
        type="range"
        min={128}
        max={320}
        step={8}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="qr-slider"
      />
    </div>
  );
}
