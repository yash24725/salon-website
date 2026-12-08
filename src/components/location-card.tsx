import { ArrowUpRight, MapPin } from "lucide-react";
import { salon } from "@/lib/salon";

export function LocationCard() {
  return (
    <a className="location-card" href={salon.directions} target="_blank" rel="noreferrer" aria-label={`Get directions to ${salon.name} in Google Maps (opens in a new tab)`}>
      <svg className="location-art" viewBox="0 0 650 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="650" height="440" fill="#f0e2d7" />
        <path fill="#e9c9c6" d="M487-35c-38 63-65 129-64 203 2 122 71 193 110 297h135V-35Z" />
        <path d="M470-22c-38 68-63 131-62 194 1 121 71 195 106 281" fill="none" stroke="#f9eee2" strokeWidth="19" />
        <path d="M453-33c-33 62-61 132-60 203 2 121 68 196 108 289" fill="none" stroke="#cfaaa8" strokeWidth="1.3" />
        <g fill="none" stroke="#fff8ee" strokeLinecap="round">
          <path strokeWidth="9" d="m29-20 113 89 56 74 107 58 90 21M-24 78l127 75 77 58 86 34 92 19 52 1M-21 179l119 49 62 48 68 35 95 16 116 5M-23 276l107 52 54 47 63 24 132 13 145-1M99 1l89 34 78 43 76 43 54 8" />
          <path strokeWidth="8" d="M180-27 96 150 59 239 21 333l-51 104M274-24l-56 118-57 103-47 106-40 99-10 49M363-37l-46 102-45 95-34 91-31 86-42 112M426-19l-57 101-50 124-1 112 12 115" />
          <path strokeWidth="5" d="m6 120 76 44m10 215 39 18m108-213 85 26M217 34l-19 48m-1 281 123 18m-61-104 57 16M336 59l49 19M16 31 58 61" />
        </g>
        <path fill="#e9d6cf" d="m281 117 35-75 46 26-29 77ZM115 248l30-68 44 35-32 69ZM234 360l27-57 48 18 6 66-70-6Z" opacity=".7" />
        <g fill="none" stroke="#f8e4dc" strokeWidth="1.5" opacity=".84">
          <path d="M538-8c-71 99-82 207-13 309 29 43 54 81 70 145" />
          <path d="M564-8c-65 106-71 201-15 291 34 55 60 95 75 161" />
          <path d="M591-12c-63 106-58 197-9 282 35 61 56 111 70 176" />
          <path d="M621-12c-49 93-52 184-7 260 22 37 40 72 57 110" />
        </g>
        <circle cx="398" cy="207" r="29" fill="#9a5269" opacity=".16" />
        <circle cx="398" cy="207" r="43" fill="none" stroke="#9a5269" opacity=".28" />
        <text x="236" y="179" className="map-label">NORTH BEACH</text>
        <text x="543" y="159" textAnchor="middle" className="map-water-label">INDIAN</text>
        <text x="543" y="176" textAnchor="middle" className="map-water-label">OCEAN</text>
      </svg>
      <span className="map-pin"><MapPin size={24} aria-hidden="true" /></span>
      <span className="map-note">Illustrated map</span>
      <span className="map-caption">
        <span><strong>{salon.name}</strong><span>{salon.locality}</span></span>
        <span className="map-arrow"><ArrowUpRight size={19} aria-hidden="true" /></span>
      </span>
    </a>
  );
}
