"use client";

import React from "react";
import { splitBrandSegments } from "@/lib/brandHighlight";

export function BrandText({ text }: { text: string }) {
  const segments = splitBrandSegments(text);

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.brand === "insea") {
          return (
            <span key={idx} className="brand-highlight brand-insea">
              {seg.text}
            </span>
          );
        }
        if (seg.brand === "orange") {
          return (
            <span key={idx} className="brand-highlight brand-orange">
              {seg.text}
            </span>
          );
        }
        return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
      })}
    </>
  );
}
