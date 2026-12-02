import React, { useId, useRef } from 'react';

const TIP_WIDTH = 250; // matches .st-tip
const EDGE = 8;

// gold (i) that explains a figure on hover or keyboard focus
export function Info({ label, text }) {
  const id = useId();
  const ref = useRef(null);
  // slide the tip sideways when centering it on the icon would run it off screen
  function place() {
    const el = ref.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const w = Math.min(TIP_WIDTH, vw - EDGE * 2);
    const left = box.left + box.width / 2 - w / 2;
    const shift = Math.max(EDGE, Math.min(left, vw - EDGE - w)) - left;
    el.style.setProperty('--tip-shift', `${Math.round(shift)}px`);
  }
  return (
    <span className="st-info" ref={ref} onMouseEnter={place} onFocus={place}>
      <button type="button" className="st-info-btn" aria-label={`How ${label} is calculated`} aria-describedby={id}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><path d="M12 8h.01" />
        </svg>
      </button>
      <span role="tooltip" id={id} className="st-tip">{text}</span>
    </span>
  );
}
