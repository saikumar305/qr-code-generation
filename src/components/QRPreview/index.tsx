import "./styles.css";

function PlaceholderIcon() {
  return (
    <svg
      width="52"
      height="52"
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.25 }}
    >
      <rect
        x="4"
        y="4"
        width="18"
        height="18"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <rect x="9" y="9" width="8" height="8" fill="currentColor" />
      <rect
        x="30"
        y="4"
        width="18"
        height="18"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <rect x="35" y="9" width="8" height="8" fill="currentColor" />
      <rect
        x="4"
        y="30"
        width="18"
        height="18"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <rect x="9" y="35" width="8" height="8" fill="currentColor" />
      <rect x="30" y="30" width="8" height="8" fill="currentColor" />
      <rect x="42" y="30" width="8" height="8" fill="currentColor" />
      <rect x="30" y="42" width="18" height="4" fill="currentColor" />
    </svg>
  );
}

export default function QRPreview({
  text,
  fgColor,
  bgColor,
  size,
  ecLevel,
  qrRef,
  QRCode,
}) {
  const isEmpty = !text.trim();

  return (
    <div className="preview-box" style={{ minHeight: size + 48 }}>
      {isEmpty ? (
        <div className="qr-placeholder">
          <PlaceholderIcon />
          <span className="placeholder-text">Start typing to generate</span>
        </div>
      ) : (
        <div ref={qrRef} className="qr-canvas" style={{ background: bgColor }}>
          {QRCode && (
            <QRCode
              value={text}
              size={size}
              fgColor={fgColor}
              bgColor={bgColor}
              level={ecLevel}
            />
          )}
        </div>
      )}
    </div>
  );
}
