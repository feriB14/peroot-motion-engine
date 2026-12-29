import React from "react";

export type PerootPose = "standing" | "sitting" | "walking" | "leaning" | "waving";
export type PerootExpression = "neutral" | "happy" | "sad" | "tired" | "thinking" | "surprised";

export interface PerootCharacterProps {
  pose?: PerootPose;
  expression?: PerootExpression;
  frame?: number;
  width?: number | string;
  height?: number | string;
  className?: string;
}

/**
 * PERoot's canonical reusable 2D character.
 * Keep all poses and expressions in this component so face, hair, outfit,
 * proportions, line weight and palette cannot drift between scenes.
 */
export function PerootCharacter({
  pose = "standing",
  expression = "neutral",
  frame = 0,
  width = 360,
  height = 640,
  className,
}: PerootCharacterProps) {
  const bob = pose === "standing" ? Math.sin(frame / 10) * 2.2 : 0;
  const headTilt = pose === "thinking" as PerootPose ? -5 : 0;
  const face = {
    neutral: { eyes: "M142 174 Q151 169 160 174 M194 174 Q203 169 212 174", brow: "M141 160 L160 158 M194 158 L213 160", mouth: "M169 199 Q177 202 185 199" },
    happy: { eyes: "M142 174 Q151 164 160 174 M194 174 Q203 164 212 174", brow: "M141 160 Q151 156 160 160 M194 160 Q203 156 213 160", mouth: "M163 195 Q177 211 191 195" },
    sad: { eyes: "M142 178 Q151 183 160 178 M194 178 Q203 183 212 178", brow: "M141 158 L160 165 M194 165 L213 158", mouth: "M165 207 Q177 198 189 207" },
    tired: { eyes: "M140 178 Q151 185 162 178 M192 178 Q203 185 214 178", brow: "M141 164 L161 166 M193 166 L213 164", mouth: "M168 205 Q177 202 186 205" },
    thinking: { eyes: "M143 174 Q151 169 160 174 M194 171 Q204 164 213 171", brow: "M141 160 L160 158 M194 156 L213 153", mouth: "M169 201 Q177 197 185 201" },
    surprised: { eyes: "M145 173 Q151 164 157 173 Q151 182 145 173 M197 173 Q203 164 209 173 Q203 182 197 173", brow: "M141 154 Q151 149 161 154 M193 154 Q203 149 213 154", mouth: "M171 195 Q177 207 183 195 Q177 189 171 195" },
  }[expression];
  const seated = pose === "sitting";
  const walking = pose === "walking";
  const leaning = pose === "leaning";
  const waving = pose === "waving";

  return (
    <svg className={className} width={width} height={height} viewBox="0 0 360 640" role="img" aria-label={`PERoot character, ${pose} pose, ${expression} expression`}>
      <defs>
        <linearGradient id="peroot-hoodie" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#294A70" /><stop offset="1" stopColor="#142943" />
        </linearGradient>
        <linearGradient id="peroot-skin" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#F0C5A5" /><stop offset="1" stopColor="#C98F70" />
        </linearGradient>
      </defs>
      <g transform={`translate(0 ${bob})`}>
        {/* Rear hair silhouette and head */}
        <g transform={`rotate(${headTilt} 178 180)`}>
          <path d="M126 159 Q111 118 137 91 Q151 65 183 73 Q222 65 237 101 Q251 128 230 171 L218 205 L132 199 Z" fill="#171B25" stroke="#10141D" strokeWidth="5" strokeLinejoin="round"/>
          <path d="M132 137 Q112 112 133 91 L151 109 Q151 83 173 72 L180 104 Q198 76 218 91 L210 113 Q238 104 241 131 L222 151 Q194 136 174 145 Q151 140 132 157 Z" fill="#252B38" stroke="#111722" strokeWidth="4" strokeLinejoin="round"/>
          <path d="M136 151 Q129 179 139 209 Q149 238 178 242 Q209 239 220 207 L225 159 Q202 143 181 151 Q157 144 136 151 Z" fill="url(#peroot-skin)" stroke="#8D604E" strokeWidth="4"/>
          <path d={face.brow} fill="none" stroke="#49352F" strokeWidth="4" strokeLinecap="round"/>
          <path d={face.eyes} fill="none" stroke="#292A31" strokeWidth="5" strokeLinecap="round"/>
          <path d="M178 177 L174 190 L181 191" fill="none" stroke="#A66E58" strokeWidth="3" strokeLinecap="round"/>
          <path d={face.mouth} fill="none" stroke="#8F514B" strokeWidth="4" strokeLinecap="round"/>
          <path d="M136 186 Q126 185 130 199 M220 186 Q230 185 226 199" fill="none" stroke="#B77F68" strokeWidth="3"/>
        </g>

        {/* Neck and torso: black shirt under navy hoodie */}
        <path d="M159 231 L159 257 L198 257 L198 231" fill="url(#peroot-skin)" stroke="#8D604E" strokeWidth="3"/>
        <path d="M119 257 Q142 239 160 246 L178 267 L198 246 Q226 244 244 262 L266 389 Q220 412 178 408 Q133 411 94 389 Z" fill="url(#peroot-hoodie)" stroke="#101E31" strokeWidth="6" strokeLinejoin="round"/>
        <path d="M160 248 L178 270 L198 248 L210 264 L193 302 L178 289 L163 302 L146 264 Z" fill="#101720" stroke="#0C1725" strokeWidth="3"/>
        <path d="M178 289 L178 388" stroke="#54708E" strokeWidth="3" opacity=".7"/>
        <path d="M125 286 Q112 324 121 360 M231 286 Q244 324 235 360" fill="none" stroke="#456386" strokeWidth="4" opacity=".7"/>
        <path d="M145 371 Q178 381 211 371" fill="none" stroke="#0D1D31" strokeWidth="4"/>
        <path d="M159 308 L174 318 L159 328 M197 318 L212 308 L212 328" fill="none" stroke="#8EA5BD" strokeWidth="3"/>

        {/* Arms and hands; same navy sleeves in every pose */}
        <g transform={walking ? "rotate(-17 124 273)" : waving ? "rotate(-50 124 273)" : leaning ? "rotate(19 124 273)" : "rotate(4 124 273)"}>
          <path d="M124 267 Q103 277 99 315 L91 356" fill="none" stroke="#182D47" strokeWidth="34" strokeLinecap="round"/>
          <path d="M91 350 L85 373" stroke="url(#peroot-skin)" strokeWidth="20" strokeLinecap="round"/>
          <path d="M107 290 L91 349" stroke="#405D7D" strokeWidth="4" opacity=".8"/>
        </g>
        <g transform={waving ? "rotate(145 235 273)" : walking ? "rotate(17 235 273)" : leaning ? "rotate(-20 235 273)" : "rotate(-4 235 273)"}>
          <path d="M235 267 Q257 277 261 315 L269 352" fill="none" stroke="#182D47" strokeWidth="34" strokeLinecap="round"/>
          <path d="M269 346 L275 369" stroke="url(#peroot-skin)" strokeWidth="20" strokeLinecap="round"/>
          <path d="M252 290 L269 346" stroke="#405D7D" strokeWidth="4" opacity=".8"/>
          {waving && <path d="M274 370 L287 356 M275 370 L294 369" stroke="#C98F70" strokeWidth="6" strokeLinecap="round"/>}
        </g>
        {/* Black wristwatch */}
        <g transform="translate(82 355) rotate(-12)">
          <rect x="-9" y="-9" width="19" height="27" rx="5" fill="#11151D"/>
          <rect x="-7" y="-5" width="15" height="17" rx="3" fill="#27394E" stroke="#8397A9" strokeWidth="1.5"/>
        </g>

        {/* Legs: dark jeans; seated variant bends both knees */}
        {seated ? (
          <g>
            <path d="M113 391 Q145 384 178 401 L190 468 L143 486 L91 456 Z" fill="#202B3A" stroke="#111A27" strokeWidth="6"/>
            <path d="M190 455 L247 462 L282 515 L257 535 L194 495 Z" fill="#202B3A" stroke="#111A27" strokeWidth="6"/>
            <path d="M91 454 L72 509 L124 527 L159 482" fill="#202B3A" stroke="#111A27" strokeWidth="6"/>
            <path d="M254 520 L307 535 L314 558 L252 558 L235 544 Z" fill="#171D28" stroke="#0E141E" strokeWidth="5"/>
            <path d="M67 507 L111 520 L117 544 L55 544 L48 531 Z" fill="#171D28" stroke="#0E141E" strokeWidth="5"/>
          </g>
        ) : (
          <g>
            <path d={walking ? "M111 389 L171 397 L155 505 L119 536 L94 519 L111 463 Z" : "M111 389 Q145 399 174 398 L169 535 L122 535 Z"} fill="#202B3A" stroke="#111A27" strokeWidth="6" strokeLinejoin="round"/>
            <path d={walking ? "M181 397 L244 389 L252 481 L279 517 L249 538 L207 500 Z" : "M181 398 Q213 399 245 389 L247 535 L199 535 Z"} fill="#202B3A" stroke="#111A27" strokeWidth="6" strokeLinejoin="round"/>
            <path d="M119 520 L169 520 L169 544 L117 544 Z M198 520 L247 520 L247 544 L198 544 Z" fill="#111923"/>
            <path d="M111 540 Q137 530 174 543 L181 566 Q177 580 151 580 L91 580 Q79 573 91 557 Z" fill="#151B25" stroke="#090E16" strokeWidth="5"/>
            <path d="M195 542 Q221 530 251 543 L275 558 Q281 573 262 580 L201 580 Q186 575 190 560 Z" fill="#151B25" stroke="#090E16" strokeWidth="5"/>
            <path d="M99 561 L164 561 M202 561 L267 561" stroke="#D6DCE3" strokeWidth="4" strokeLinecap="round"/>
            <path d="M113 547 L159 547 M207 547 L250 547" stroke="#75879A" strokeWidth="3"/>
          </g>
        )}
        {/* Hoodie pocket and seam details */}
        <path d="M135 345 Q178 361 221 345 L213 380 Q178 394 143 380 Z" fill="#1A304A" stroke="#0E1C2D" strokeWidth="3"/>
        <path d="M155 350 L155 362 M201 350 L201 362" stroke="#6D86A0" strokeWidth="3"/>
      </g>
    </svg>
  );
}

export default PerootCharacter;
