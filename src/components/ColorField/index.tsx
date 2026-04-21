import { useState, useEffect } from "react";
import { isValidHex } from "../../utils";
import "./styles.css";

export default function ColorField({ label, value, onChange }) {
  const [hex, setHex] = useState(value);

  useEffect(() => setHex(value), [value]);

  const handleHexInput = (e) => {
    const v = e.target.value;
    setHex(v);
    if (isValidHex(v)) onChange(v);
  };

  const handlePickerChange = (e) => {
    setHex(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="qr-field">
      <label className="qr-label">{label}</label>
      <div className="color-row">
        <input
          type="color"
          value={value}
          onChange={handlePickerChange}
          className="color-swatch"
          title="Pick color"
        />
        <input
          type="text"
          value={hex}
          maxLength={7}
          onChange={handleHexInput}
          placeholder="#000000"
          className="hex-input"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
