import React from "react";

interface OfficeSceneProps {
  width?: number;
  height?: number;
}

export const OfficeScene: React.FC<OfficeSceneProps> = ({
  width = 1080,
  height = 1920,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 1080 1920"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <linearGradient id="office-wall" x2="0" y2="1">
        <stop offset="0%" stopColor="#263b59" />
        <stop offset="100%" stopColor="#17263c" />
      </linearGradient>
      <linearGradient id="office-floor" x2="0" y2="1">
        <stop offset="0%" stopColor="#34465a" />
        <stop offset="100%" stopColor="#172333" />
      </linearGradient>
    </defs>

    <rect width="1080" height="1920" fill="url(#office-wall)" />

    {/* Jendela */}
    <rect x="90" y="220" width="900" height="500" rx="22" fill="#172a43" />
    <rect x="112" y="242" width="856" height="456" fill="#87b9d4" />
    <path d="M112 550 L968 390 L968 698 L112 698Z" fill="#b5d5df" />
    <path d="M530 242V698 M112 470H968" stroke="#dcecf0" strokeWidth="22" />

    {/* Gedung di luar */}
    <g fill="#647f98">
      <rect x="160" y="420" width="120" height="278" />
      <rect x="320" y="350" width="155" height="348" />
      <rect x="600" y="390" width="120" height="308" />
      <rect x="770" y="320" width="150" height="378" />
    </g>
    <g fill="#d7e7e9">
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={180 + (i % 3) * 35} y={450 + Math.floor(i / 3) * 65} width="15" height="24" />
      ))}
    </g>

    {/* Dinding dan lantai */}
    <path d="M0 1100H1080V1920H0Z" fill="url(#office-floor)" />
    <path d="M0 1100H1080" stroke="#52677c" strokeWidth="12" />

    {/* Jam dinding */}
    <circle cx="900" cy="850" r="75" fill="#e9edf0" />
    <circle cx="900" cy="850" r="65" fill="#fff" />
    <path d="M900 800V850L940 870" stroke="#26364b" strokeWidth="8" strokeLinecap="round" />
    <circle cx="900" cy="850" r="8" fill="#26364b" />

    {/* Meja kerja */}
    <rect x="120" y="1180" width="840" height="45" rx="12" fill="#9a6547" />
    <rect x="170" y="1225" width="55" height="420" fill="#684631" />
    <rect x="855" y="1225" width="55" height="420" fill="#684631" />
    <rect x="250" y="1230" width="580" height="25" fill="#b77c55" />

    {/* Monitor */}
    <rect x="385" y="850" width="320" height="270" rx="20" fill="#101820" />
    <rect x="405" y="870" width="280" height="225" rx="8" fill="#4388a8" />
    <rect x="530" y="1120" width="35" height="60" fill="#263746" />
    <rect x="475" y="1170" width="145" height="15" rx="7" fill="#263746" />

    {/* Tampilan layar */}
    <rect x="430" y="900" width="230" height="20" rx="5" fill="#c9e7ee" />
    <rect x="430" y="945" width="170" height="12" rx="5" fill="#a7d1df" />
    <rect x="430" y="975" width="200" height="12" rx="5" fill="#a7d1df" />
    <rect x="430" y="1005" width="130" height="12" rx="5" fill="#a7d1df" />

    {/* Keyboard */}
    <rect x="420" y="1145" width="250" height="24" rx="8" fill="#303f4d" />

    {/* Dokumen */}
    <rect x="730" y="1080" width="115" height="90" rx="5" fill="#f2e7c9" transform="rotate(-8 730 1080)" />
    <path d="M745 1100H820 M745 1120H810 M745 1140H800" stroke="#9c927f" strokeWidth="5" />

    {/* Kursi kantor */}
    <rect x="390" y="1330" width="300" height="240" rx="65" fill="#26384c" />
    <rect x="350" y="1500" width="380" height="55" rx="25" fill="#344d65" />
    <rect x="520" y="1550" width="45" height="140" fill="#182738" />
    <path d="M540 1685L430 1750 M540 1685L650 1750 M540 1685L540 1780" stroke="#182738" strokeWidth="24" strokeLinecap="round" />
    <circle cx="420" cy="1760" r="22" fill="#111d2b" />
    <circle cx="660" cy="1760" r="22" fill="#111d2b" />
    <circle cx="540" cy="1790" r="22" fill="#111d2b" />
  </svg>
);
