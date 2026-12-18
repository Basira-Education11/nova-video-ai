import React from "react";
import "./EngineSelector.css";

const engines = [
  { id: "pixverse", name: "PixVerse", kind: "Text / Image to Video", note: "Good first integration candidate" },
  { id: "kling", name: "Kling AI", kind: "Text / Image to Video", note: "Cinematic motion and image animation" },
  { id: "runway", name: "Runway", kind: "Video generation tools", note: "Advanced creative video workflow" },
  { id: "luma", name: "Luma Dream Machine", kind: "Text / Image to Video", note: "Cinematic scene generation" }
];

export function EngineSelector({ value, onChange, rtl = false }) {
  return (
    <div className="engine-grid" role="group" aria-label={rtl ? "اختيار محرك الفيديو" : "Choose video engine"}>
      {engines.map((engine) => (
        <button
          type="button"
          key={engine.id}
          className={value === engine.id ? "engine-card engine-selected" : "engine-card"}
          onClick={() => onChange(engine.id)}
          aria-pressed={value === engine.id}
        >
          <span className="engine-card-top"><b>{engine.name}</b><i>{value === engine.id ? "✓" : "✦"}</i></span>
          <span className="engine-kind">{engine.kind}</span>
          <span className="engine-note">{rtl ? "جاهز للربط الآمن" : engine.note}</span>
          <span className="engine-status">{rtl ? "يتطلب ربط API" : "API connection required"}</span>
        </button>
      ))}
    </div>
  );
}
