import React, { useState, useEffect, useRef } from "react";
import { usePaadasalai } from "../context/PaadasalaiContext.jsx";

export default function AccessibilityStudio() {
  const { a11y, updateA11y, resetA11y, speakText, stopSpeech } = usePaadasalai();
  const [open, setOpen] = useState(false);
  const rulerRef = useRef(null);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (rulerRef.current) rulerRef.current.style.top = `${e.clientY - 22}px`;
    };
    const onTouchMove = (e) => {
      if (rulerRef.current && e.touches[0]) {
        rulerRef.current.style.top = `${e.touches[0].clientY - 22}px`;
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleSpeakPage = () => {
    const main = document.querySelector("main") || document.getElementById("main-content") || document.body;
    speakText(main.innerText.slice(0, 2200), a11y.dyslexia ? 0.9 : 1.0);
  };

  return (
    <>
      <div
        ref={rulerRef}
        id="paada-reading-ruler"
        className="reading-ruler no-print"
        aria-hidden="true"
        style={{ display: a11y.ruler ? "block" : "none" }}
      />

      <div className="no-print">
        <button
          type="button"
          id="paada-a11y-fab"
          className="a11y-fab"
          aria-label="Open Accessibility and Dyslexia Settings"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span aria-hidden="true">♿</span> <span>Accessibility</span>
        </button>

        <aside
          id="paada-a11y-drawer"
          className={`a11y-drawer${open ? " is-open" : ""}`}
          role="dialog"
          aria-label="Accessibility and Dyslexia Studio"
          aria-hidden={!open}
        >
          <div className="a11y-drawer-head">
            <div>
              <strong style={{ fontSize: "1.05rem" }}>Inclusive Reading Studio</strong>
              <div style={{ fontSize: ".78rem", opacity: 0.8 }}>
                Tailored for Dyslexia, Low Vision &amp; Focus
              </div>
            </div>
            <button
              type="button"
              className="w3-close-btn"
              id="a11y-close-btn"
              aria-label="Close accessibility menu"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="a11y-section">
            <label className="a11y-toggle-row">
              <span>
                <strong>Dyslexia-Friendly Mode</strong>
                <small>Lexend / Atkinson font, wide spacing &amp; soft cream glare reduction</small>
              </span>
              <input
                type="checkbox"
                id="a11y-dyslexia"
                checked={a11y.dyslexia}
                onChange={(e) => {
                  const checked = e.target.checked;
                  updateA11y((prev) => ({
                    ...prev,
                    dyslexia: checked,
                    theme: checked && prev.theme === "default" ? "cream" : prev.theme
                  }));
                }}
              />
            </label>

            <label className="a11y-toggle-row">
              <span>
                <strong>Reading Focus Ruler</strong>
                <small>Highlighted guide follows your cursor line by line</small>
              </span>
              <input
                type="checkbox"
                id="a11y-ruler"
                checked={a11y.ruler}
                onChange={(e) => updateA11y({ ruler: e.target.checked })}
              />
            </label>

            <label className="a11y-toggle-row">
              <span>
                <strong>Reduce Motion</strong>
                <small>Stops animations and smooth scrolling</small>
              </span>
              <input
                type="checkbox"
                id="a11y-motion"
                checked={a11y.reduceMotion}
                onChange={(e) => updateA11y({ reduceMotion: e.target.checked })}
              />
            </label>
          </div>

          <div className="a11y-section">
            <div className="a11y-label">Visual Contrast &amp; Theme</div>
            <div className="a11y-theme-grid">
              {[
                { id: "default", label: "Default" },
                { id: "cream", label: "Soft Cream" },
                { id: "dark", label: "Dark Mode" },
                { id: "high-contrast", label: "High Contrast" }
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`a11y-chip${a11y.theme === t.id ? " is-active" : ""}`}
                  data-theme-pick={t.id}
                  onClick={() => updateA11y({ theme: t.id })}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="a11y-section">
            <div className="a11y-label">
              Text Size: <span id="a11y-size-val">{a11y.fontScale}%</span>
            </div>
            <div className="a11y-size-row">
              <button
                type="button"
                className="a11y-chip"
                id="a11y-dec"
                onClick={() => updateA11y((p) => ({ ...p, fontScale: Math.max(90, p.fontScale - 10) }))}
              >
                A−
              </button>
              <button
                type="button"
                className="a11y-chip"
                id="a11y-reset-size"
                onClick={() => updateA11y({ fontScale: 100 })}
              >
                100%
              </button>
              <button
                type="button"
                className="a11y-chip"
                id="a11y-inc"
                onClick={() => updateA11y((p) => ({ ...p, fontScale: Math.min(135, p.fontScale + 10) }))}
              >
                A+
              </button>
            </div>
          </div>

          <div className="a11y-section">
            <div className="a11y-label">Screen &amp; Page Read Aloud (Text-to-Speech)</div>
            <div className="a11y-size-row">
              <button
                type="button"
                className="w3-pill-btn w3-btn-green"
                id="a11y-speak-btn"
                style={{ flex: 1 }}
                onClick={handleSpeakPage}
              >
                🔊 Read Page
              </button>
              <button
                type="button"
                className="w3-pill-btn w3-btn-light"
                id="a11y-stop-btn"
                onClick={stopSpeech}
              >
                ⏹ Stop
              </button>
            </div>
          </div>

          <button
            type="button"
            className="w3-pill-btn w3-btn-light"
            id="a11y-reset-all"
            style={{ width: "100%", marginTop: ".5rem" }}
            onClick={() => {
              stopSpeech();
              resetA11y();
            }}
          >
            Reset All Preferences
          </button>
        </aside>
      </div>
    </>
  );
}