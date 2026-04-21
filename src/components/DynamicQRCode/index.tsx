import { useState, useEffect, useRef, useCallback } from "react";
import { useDebounce } from "../../hooks/useDebounce";
import { DEFAULT_CONFIG } from "../../constants";
import "./styles.css";
import ColorField from "../ColorField";
import SizeSlider from "../SizeSlider";
import ECPicker from "../ECPicker";
import QRPreview from "../QRPreview";

// Lazy-load the two libraries to keep initial bundle light
let QRCode = null;
let htmlToImage = null;

export default function DynamicQRCode() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [libsReady, setLibsReady] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const qrRef = useRef(null);

  const debouncedText = useDebounce(config.text, 80);

  // Dynamically import libraries once on mount
  useEffect(() => {
    Promise.all([import("react-qr-code"), import("html-to-image")]).then(
      ([qrMod, imgMod]) => {
        ({ QRCode } = qrMod.default);
        htmlToImage = imgMod;
        setLibsReady(true);
      },
    );
  }, []);

  const set = useCallback(
    (key) => (val) => setConfig((prev) => ({ ...prev, [key]: val })),
    [],
  );

  const handleTextChange = (e) => set("text")(e.target.value);

  const downloadPNG = async () => {
    if (!qrRef.current || !config.text.trim()) return;
    setDownloading(true);
    try {
      const dataUrl = await htmlToImage.toPng(qrRef.current, { pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = "qr-code.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("QR download failed:", err);
    } finally {
      setDownloading(false);
    }
  };

  const downloadSVG = async () => {
    if (!qrRef.current || !config.text.trim()) return;
    setDownloading(true);
    try {
      const dataUrl = await htmlToImage.toSvg(qrRef.current);
      const link = document.createElement("a");
      link.download = "qr-code.svg";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("SVG download failed:", err);
    } finally {
      setDownloading(false);
    }
  };

  const copyToClipboard = async () => {
    if (!qrRef.current || !config.text.trim()) return;
    try {
      const dataUrl = await htmlToImage.toPng(qrRef.current, { pixelRatio: 2 });
      const blob = await (await fetch(dataUrl)).blob();
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const charCount = config.text.length;
  const hasContent = config.text.trim().length > 0;

  // Use debouncedText for the actual QR to avoid re-rendering on every keypress
  const displayConfig = { ...config, text: debouncedText };

  return (
    <div className="qr-root">
      {/* Header */}
      <div className="qr-header">
        <h1 className="qr-title">QR Generator</h1>
        <p className="qr-subtitle">Updates live as you type</p>
      </div>

      <div className="qr-layout">
        {/* ── Controls panel ── */}
        <div className="qr-controls">
          {/* Text input */}
          <div className="qr-field">
            <label className="qr-label">
              URL or text
              <span
                className={
                  charCount > 800 ? "char-count-warn" : "char-count-ok"
                }
              >
                {charCount} / 900
              </span>
            </label>
            <textarea
              value={config.text}
              onChange={handleTextChange}
              placeholder="https://example.com"
              rows={3}
              maxLength={900}
              className="qr-textarea"
              spellCheck={false}
            />
          </div>

          <ColorField
            label="Foreground color"
            value={config.fgColor}
            onChange={set("fgColor")}
          />

          <ColorField
            label="Background color"
            value={config.bgColor}
            onChange={set("bgColor")}
          />

          <SizeSlider value={config.size} onChange={set("size")} />

          <ECPicker value={config.ecLevel} onChange={set("ecLevel")} />

          {/* Action buttons */}
          <div className="qr-actions">
            <button
              onClick={downloadPNG}
              disabled={!hasContent || downloading || !libsReady}
              className={
                hasContent && libsReady ? "btn-primary" : "btn-disabled"
              }
            >
              {downloading ? "Saving…" : "↓ Download PNG"}
            </button>
            <button
              onClick={downloadSVG}
              disabled={!hasContent || downloading || !libsReady}
              className={
                hasContent && libsReady ? "btn-secondary" : "btn-disabled"
              }
            >
              ↓ Download SVG
            </button>
            <button
              onClick={copyToClipboard}
              disabled={!hasContent || !libsReady}
              className={
                hasContent && libsReady ? "btn-secondary" : "btn-disabled"
              }
            >
              {copied ? "✓ Copied!" : "Copy image"}
            </button>
          </div>
        </div>

        {/* ── QR Preview panel ── */}
        <div className="qr-preview-col">
          <QRPreview
            text={displayConfig.text}
            fgColor={displayConfig.fgColor}
            bgColor={displayConfig.bgColor}
            size={displayConfig.size}
            ecLevel={displayConfig.ecLevel}
            qrRef={qrRef}
            QRCode={QRCode}
          />

          {hasContent && (
            <div className="status-row">
              <span className="ready-badge">● QR ready</span>
              <span className="dim-text">
                {charCount} char{charCount !== 1 ? "s" : ""}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
