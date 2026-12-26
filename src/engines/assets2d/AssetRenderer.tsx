import React from "react";
import { getAsset } from "./AssetCatalog";
import type { AssetRendererProps } from "./AssetTypes";

export const AssetRenderer: React.FC<AssetRendererProps> = ({
  assetId,
  x = 0,
  y = 0,
  width,
  height,
  opacity = 1,
}) => {
  const asset = getAsset(assetId);

  if (!asset) return null;

  const w = width ?? asset.width;
  const h = height ?? asset.height;

  const content = (() => {
    switch (asset.kind) {
      case "village":
        return (
          <>
            <rect width="1280" height="720" fill="#A9D8F0" />
            <circle cx="1050" cy="115" r="58" fill="#FFD76A" />
            <path d="M0 380 Q220 240 440 380 T880 360 T1280 340 V720 H0Z" fill="#82B77B" />
            <path d="M0 480 Q300 370 600 480 T1280 440 V720 H0Z" fill="#5F9D68" />
            <g transform="translate(160 280)">
              <path d="M0 110 L130 0 L260 110 V270 H0Z" fill="#E8C49A" />
              <path d="M-15 112 L130 -15 L275 112" fill="none" stroke="#784B3A" strokeWidth="22" />
              <rect x="102" y="165" width="58" height="105" fill="#80533D" />
              <rect x="25" y="135" width="55" height="55" fill="#A7D9EF" />
              <rect x="180" y="135" width="55" height="55" fill="#A7D9EF" />
            </g>
            <g transform="translate(780 320) scale(.8)">
              <path d="M0 110 L130 0 L260 110 V270 H0Z" fill="#E8C49A" />
              <path d="M-15 112 L130 -15 L275 112" fill="none" stroke="#784B3A" strokeWidth="22" />
              <rect x="102" y="165" width="58" height="105" fill="#80533D" />
            </g>
            <path d="M0 620 Q640 560 1280 620 V720 H0Z" fill="#D5B98D" />
          </>
        );

      case "school":
        return (
          <>
            <rect x="35" y="100" width="330" height="190" rx="8" fill="#F0D9A7" />
            <path d="M15 105 L200 10 L385 105Z" fill="#B84D42" />
            <rect x="165" y="190" width="70" height="100" fill="#80533D" />
            <g fill="#A7D9EF" stroke="#FFFFFF" strokeWidth="7">
              <rect x="60" y="135" width="65" height="60" />
              <rect x="275" y="135" width="65" height="60" />
            </g>
            <rect x="145" y="55" width="110" height="42" rx="5" fill="#FFFFFF" />
            <text x="200" y="83" textAnchor="middle" fontSize="23" fontWeight="bold" fill="#34516C">SEKOLAH</text>
          </>
        );

      case "house":
        return (
          <>
            <rect x="25" y="100" width="250" height="155" fill="#E9C99E" />
            <path d="M5 105 L150 5 L295 105Z" fill="#A94F42" />
            <rect x="115" y="165" width="65" height="90" fill="#80533D" />
            <rect x="45" y="130" width="55" height="55" fill="#A7D9EF" />
            <rect x="195" y="130" width="55" height="55" fill="#A7D9EF" />
          </>
        );

      case "tree":
        return (
          <>
            <path d="M78 130 L65 280 H115 L105 130Z" fill="#80533D" />
            <circle cx="90" cy="85" r="70" fill="#4C985A" />
            <circle cx="45" cy="120" r="42" fill="#62AA67" />
            <circle cx="135" cy="120" r="42" fill="#62AA67" />
          </>
        );

      case "table":
        return (
          <>
            <rect x="12" y="35" width="196" height="25" rx="5" fill="#A96E43" />
            <path d="M35 60 L25 145 M185 60 L195 145" stroke="#80533D" strokeWidth="13" />
          </>
        );

      case "chair":
        return (
          <>
            <rect x="28" y="25" width="64" height="90" rx="7" fill="#A96E43" />
            <rect x="20" y="105" width="80" height="15" rx="4" fill="#80533D" />
            <path d="M28 120 L25 165 M92 120 L95 165" stroke="#80533D" strokeWidth="10" />
          </>
        );

      case "motorcycle":
        return (
          <>
            <circle cx="55" cy="112" r="29" fill="#292929" />
            <circle cx="190" cy="112" r="29" fill="#292929" />
            <circle cx="55" cy="112" r="14" fill="#B8C5CF" />
            <circle cx="190" cy="112" r="14" fill="#B8C5CF" />
            <path d="M55 110 L92 65 L150 65 L190 110 L120 110 L92 65" fill="none" stroke="#D34E42" strokeWidth="12" strokeLinejoin="round" />
            <path d="M120 65 L145 40 L180 40" stroke="#333333" strokeWidth="8" fill="none" />
            <rect x="85" y="45" width="65" height="20" rx="8" fill="#D34E42" />
            <path d="M65 48 L100 48" stroke="#333333" strokeWidth="8" />
          </>
        );

      case "book":
        return (
          <>
            <path d="M10 15 Q50 5 50 25 V110 Q30 90 10 100Z" fill="#3979B8" />
            <path d="M50 25 Q75 5 95 15 V100 Q70 90 50 110Z" fill="#E9E3D3" />
            <path d="M50 25 V110" stroke="#FFFFFF" strokeWidth="4" />
          </>
        );

      case "clock":
        return (
          <>
            <circle cx="60" cy="60" r="53" fill="#F4F0E7" stroke="#5B6570" strokeWidth="7" />
            <path d="M60 60 L60 22 M60 60 L88 70" stroke="#303A46" strokeWidth="5" strokeLinecap="round" />
            <circle cx="60" cy="60" r="5" fill="#303A46" />
          </>
        );

      case "road":
        return (
          <>
            <rect width="1280" height="300" fill="#79A86D" />
            <path d="M0 70 Q640 30 1280 70 V260 Q640 220 0 260Z" fill="#565B60" />
            <path d="M0 165 Q640 125 1280 165" stroke="#F4E6B8" strokeWidth="9" strokeDasharray="65 45" fill="none" />
          </>
        );

      default:
        return null;
    }
  })();

  return (
    <svg
      x={x}
      y={y}
      width={w}
      height={h}
      viewBox={`0 0 ${asset.width} ${asset.height}`}
      opacity={opacity}
      xmlns="http://www.w3.org/2000/svg"
    >
      {content}
    </svg>
  );
};
