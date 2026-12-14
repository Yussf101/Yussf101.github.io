import React from "react";

interface WaveIconProps {
  children: React.ReactNode;
  size?: number;
}

/**
 * Duplicates its child SVG vertically inside a clipped window so hover
 * smoothly slides the incoming twin glyph into view.
 */
export function WaveIcon({ children, size }: WaveIconProps) {
  const style = size ? ({ "--wave-icon-size": `${size}px` } as React.CSSProperties) : undefined;
  return (
    <span className="wave-icon" style={style} aria-hidden="true">
      <span className="wave-icon-track">
        <span className="wave-icon-glyph">{children}</span>
        <span className="wave-icon-glyph">{children}</span>
      </span>
    </span>
  );
}
