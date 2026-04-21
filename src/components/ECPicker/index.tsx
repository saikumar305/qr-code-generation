import "./styles.css";
import { EC_LEVELS } from "../../constants";

export default function ECPicker({ value, onChange }) {
  return (
    <div className="qr-field">
      <label className="qr-label">Error correction</label>
      <div className="ec-row">
        {EC_LEVELS.map((lvl) => (
          <button
            key={lvl.value}
            onClick={() => onChange(lvl.value)}
            title={lvl.hint}
            className={`ec-btn${value === lvl.value ? " ec-btn--active" : ""}`}
          >
            {lvl.label}
          </button>
        ))}
      </div>
    </div>
  );
}
