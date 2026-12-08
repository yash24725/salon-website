import type { SVGProps } from "react";
import { salon } from "@/lib/salon";

export function SisterMark(props: SVGProps<SVGSVGElement>) {
  const petal = "M24 24C15.3 20.8 11.7 12.3 16.3 7.8c4.3-4.2 11.5 1 10.6 8.5-.4 3-1.6 5.5-2.9 7.7Z";

  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d={petal} />
      <path d={petal} transform="rotate(90 24 24)" />
      <path d={petal} transform="rotate(180 24 24)" />
      <path d={petal} transform="rotate(270 24 24)" />
    </svg>
  );
}

export function Glimmer(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0c.73 7.94 4.06 11.27 12 12-7.94.73-11.27 4.06-12 12C11.27 16.06 7.94 12.73 0 12 7.94 11.27 11.27 7.94 12 0Z" />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label={`${salon.name} — Home`}>
      <SisterMark className="brand-mark" />
      <span className="brand-type">
        <span className="brand-name">Sisters</span>
        <span className="brand-caption">Hair &amp; Beauty Salon</span>
      </span>
    </a>
  );
}

export function BeautySeal() {
  return (
    <svg className="beauty-seal" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <path id="beauty-seal-text" d="M60 60m-41 0a41 41 0 1 1 82 0a41 41 0 1 1-82 0" />
      </defs>
      <circle cx="60" cy="60" r="59" fill="#f5dbd2" />
      <circle cx="60" cy="60" r="53.8" fill="none" stroke="currentColor" strokeWidth=".75" opacity=".55" />
      <text fill="currentColor" dy="3.2" textLength="236" lengthAdjust="spacing">
        <textPath href="#beauty-seal-text" startOffset="50%" textAnchor="middle">GOOD HAIR ✦ GOOD MOOD ✦ </textPath>
      </text>
      <Glimmer x="43" y="43" width="34" height="34" />
      <Glimmer x="75" y="38" width="9" height="9" />
      <Glimmer x="37" y="73" width="7" height="7" />
    </svg>
  );
}
