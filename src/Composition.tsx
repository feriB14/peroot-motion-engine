import { withWatermark } from "./engines/branding/Watermark";
import { ProjectComposition } from "./ProjectComposition";
import { CharacterSheetComposition } from "./characters/CharacterSheet";
import React from "react";
import { NARRATION_DURATION, narrationSegments } from "./narration-timing";
import {
  AbsoluteFill,
  Audio,
  Composition,
  interpolate,
  staticFile,
  useCurrentFrame,
  Easing,
} from "remotion";

const W = 1080;
const H = 1920;
const scenes = [
  {
    title: "SELAMAT DATANG DI 2026",
    subtitle: "Tahun ketika pekerjaan tidak pernah selesai.",
    accent: "#42D9FF",
  },
  {
    title: "TARGET TERUS MENINGKAT",
    subtitle: "Rapat pagi, revisi siang, lembur malam.",
    accent: "#FFB547",
  },
  {
    title: "BIAYA HIDUP IKUT NAIK",
    subtitle: "Harga naik. Tuntutan naik. Gaji tetap.",
    accent: "#FF6685",
  },
  {
    title: "AI DATANG MEMBANTU",
    subtitle: "Tenang. Kita sudah lelah sebelum digantikan.",
    accent: "#9C8CFF",
  },
  {
    title: "BESOK TETAP MASUK",
    subtitle: "Cicilan tidak menerima alasan burnout.",
    accent: "#62E6B1",
  },
  {
    title: "SEMOGA HIDUP IKUT NAIK",
    subtitle: "Bukan cuma target perusahaan.",
    accent: "#42D9FF",
  },
];

const Text = ({
  children,
  size = 32,
  color = "white",
  weight = 700,
}: {
  children: React.ReactNode;
  size?: number;
  color?: string;
  weight?: number;
}) => (
  <span style={{
    color,
    fontSize: size,
    fontWeight: weight,
    fontFamily: "Arial, sans-serif",
    letterSpacing: 1,
  }}>{children}</span>
);

function Worker({ frame }: { frame: number }) {
  const bob = Math.sin(frame / 9) * 5;
  const tired = Math.sin(frame / 17) * 2;
  return (
    <g transform={`translate(620 ${420 + bob})`}>
      {/* kursi */}
      <rect x="-75" y="80" width="150" height="18" rx="8" fill="#263C5C" />
      <path d="M-65 90 L-85 165 M65 90 L85 165" stroke="#54718E" strokeWidth="9" />
      {/* badan */}
      <path d="M-85 20 Q-90 -35 0 -40 Q90 -35 85 20 L65 95 H-65 Z"
        fill="#24618C" stroke="#55DFFF" strokeWidth="4" />
      {/* leher dan kepala */}
      <rect x="-17" y="-65" width="34" height="35" rx="10" fill="#C98F6C" />
      <circle cx="0" cy="-100" r="48" fill="#D9A17C" />
      {/* rambut */}
      <path d="M-46 -103 Q-48 -158 0 -151 Q48 -153 48 -103
        Q20 -130 -10 -116 Q-30 -105 -46 -103" fill="#263044" />
      {/* mata lelah */}
      <path d={`M-25 -98 Q-15 ${-92 + tired} -5 -98 M8 -98 Q18 ${-92 + tired} 28 -98`}
        stroke="#29252A" strokeWidth="4" fill="none" />
      <path d="M-10 -72 Q0 -67 10 -72" stroke="#814C43" strokeWidth="3" fill="none" />
      {/* tangan */}
      <path d="M-70 5 L-125 55 M70 5 L125 55" stroke="#D9A17C" strokeWidth="18" strokeLinecap="round" />
      {/* meja */}
      <rect x="-210" y="60" width="420" height="20" rx="5" fill="#536B83" />
      <path d="M-180 80 V155 M180 80 V155" stroke="#536B83" strokeWidth="12" />
      {/* laptop */}
      <rect x="-65" y="5" width="130" height="72" rx="7" fill="#111D31" stroke="#65DFFF" strokeWidth="4" />
      <rect x="-55" y="15" width="110" height="52" rx="3" fill="#123D60" />
      <path d="M-80 80 H80 L65 90 H-65 Z" fill="#9AB9CB" />
    </g>
  );
}

function Clock({ frame }: { frame: number }) {
  const angle = frame * 3;
  return (
    <g transform="translate(1020 190)">
      <circle r="78" fill="#172D49" stroke="#FFCB70" strokeWidth="7" />
      <circle r="5" fill="white" />
      <path d="M0 -58 V-48 M58 0 H48 M0 58 V48 M-58 0 H-48"
        stroke="#FFCB70" strokeWidth="5" />
      <path d={`M0 0 L${Math.sin(angle * Math.PI / 180) * 40} ${-Math.cos(angle * Math.PI / 180) * 40}`}
        stroke="#FFCB70" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 0 L35 15" stroke="white" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function Bills({ frame }: { frame: number }) {
  return (
    <g>
      {[0, 1, 2, 3].map(i => {
        const y = 190 + i * 85 + Math.sin(frame / 12 + i) * 10;
        return (
          <g key={i} transform={`translate(${170 + i * 35} ${y}) rotate(${-8 + i * 5})`}>
            <rect width="120" height="55" rx="7" fill="#174D45" stroke="#68E6B3" strokeWidth="3" />
            <circle cx="60" cy="27" r="16" fill="none" stroke="#68E6B3" strokeWidth="3" />
            <text x="60" y="34" textAnchor="middle" fill="#A7FFE0" fontSize="20">Rp</text>
          </g>
        );
      })}
      <path d="M150 140 L330 90" stroke="#FF6685" strokeWidth="8" strokeLinecap="round" />
      <path d="M300 80 L330 90 L310 115" stroke="#FF6685" strokeWidth="8" fill="none" />
    </g>
  );
}

function Robot({ frame }: { frame: number }) {
  const y = Math.sin(frame / 12) * 12;
  return (
    <g transform={`translate(970 ${400 + y})`}>
      <rect x="-75" y="-100" width="150" height="145" rx="35"
        fill="#263B67" stroke="#A99AFF" strokeWidth="6" />
      <rect x="-48" y="-60" width="96" height="50" rx="12" fill="#111B38" />
      <circle cx="-22" cy="-35" r="9" fill="#75E7FF" />
      <circle cx="22" cy="-35" r="9" fill="#75E7FF" />
      <path d="M-22 15 Q0 32 22 15" stroke="#75E7FF" strokeWidth="5" fill="none" />
      <path d="M0 -100 V-135 M-12 -135 H12" stroke="#A99AFF" strokeWidth="7" />
      <path d="M-75 -45 L-115 -10 M75 -45 L115 -10" stroke="#A99AFF" strokeWidth="13" strokeLinecap="round" />
      <path d="M-42 45 L-50 105 M42 45 L50 105" stroke="#A99AFF" strokeWidth="15" strokeLinecap="round" />
    </g>
  );
}

function FallingTasks({ frame }: { frame: number }) {
  return (
    <g>
      {["URGENT", "REVISI", "MEETING", "DEADLINE", "FOLLOW UP"].map((label, i) => {
        const x = 170 + i * 205;
        const y = (frame * (2 + i * 0.3) + i * 150) % 560 + 40;
        return (
          <g key={label} transform={`translate(${x} ${y}) rotate(${i % 2 ? 8 : -8})`}>
            <rect x="-60" y="-24" width="120" height="48" rx="8"
              fill="#273A58" stroke="#FFB547" strokeWidth="2" />
            <text textAnchor="middle" y="7" fill="#FFE1AC" fontSize="14" fontWeight="bold">{label}</text>
          </g>
        );
      })}
    </g>
  );
}

function SceneVisual({ scene, frame }: { scene: number; frame: number }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <defs>
        <radialGradient id="glow">
          <stop offset="0%" stopColor="#174B75" />
          <stop offset="100%" stopColor="#071323" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#glow)" />
      {Array.from({ length: 35 }, (_, i) => (
        <circle key={i}
          cx={(i * 173 + frame * 0.25) % W}
          cy={(i * 97) % H}
          r={1 + i % 3}
          fill="#7ADFFF"
          opacity=".3"
        />
      ))}
      <g transform="translate(28 600) scale(0.8)">
      {scene === 0 && <>
        <Worker frame={frame} />
        <Clock frame={frame} />
        <FallingTasks frame={frame} />
      </>}
      {scene === 1 && <>
        <Worker frame={frame} />
        <FallingTasks frame={frame} />
        <Clock frame={frame} />
      </>}
      {scene === 2 && <>
        <Bills frame={frame} />
        <Worker frame={frame} />
        <path d="M820 510 L1100 510" stroke="#FF6685" strokeWidth="5" />
        <text x="960" y="480" fill="#FF9AAE" fontSize="28" textAnchor="middle">GAJI</text>
        <path d="M860 540 L1060 540" stroke="#FF6685" strokeWidth="3" strokeDasharray="8 8" />
      </>}
      {scene === 3 && <>
        <Robot frame={frame} />
        <Worker frame={frame} />
        <path d="M830 260 L900 220" stroke="#A99AFF" strokeWidth="4" />
        <text x="900" y="195" fill="#C8BEFF" fontSize="24">AI ASSISTANT</text>
      </>}
      {scene === 4 && <>
        <Worker frame={frame} />
        <Clock frame={frame} />
        <g transform="translate(1000 510)">
          <rect x="-105" y="-45" width="210" height="90" rx="15" fill="#4A273B" stroke="#FF6685" strokeWidth="4" />
          <text textAnchor="middle" y="8" fill="#FFB4C5" fontSize="24">CICILAN</text>
        </g>
      </>}
      {scene === 5 && <>
        <Worker frame={frame} />
        <g transform="translate(980 330)">
          <circle r="120" fill="none" stroke="#42D9FF" strokeWidth="5" strokeDasharray="20 14" />
          <path d="M-55 0 L-15 40 L65 -50" stroke="#62E6B1" strokeWidth="15" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </>}
      </g>
    </svg>
  );
}


const FPS = 30;
const TOTAL_FRAMES = Math.ceil(NARRATION_DURATION * FPS) + 45;
const SCENE_FRAMES = TOTAL_FRAMES / scenes.length;

function WorkAnxiety2026() {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const scene = Math.min(5, Math.floor(frame / SCENE_FRAMES));
  const localFrame = frame % SCENE_FRAMES;
  const data = scenes[scene];

  const enter = interpolate(localFrame, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const activeSubtitle = narrationSegments.find(
    item => seconds >= item.start && seconds <= item.end
  );

  return (
    <AbsoluteFill style={{
      backgroundColor: "#071323",
      overflow: "hidden",
      fontFamily: "Arial, sans-serif"
    }}>
      <AbsoluteFill>
        <SceneVisual scene={scene} frame={frame} />
      </AbsoluteFill>

      <AbsoluteFill style={{
        padding: "75px 65px",
        justifyContent: "space-between",
        background: "linear-gradient(180deg, rgba(3,10,22,.72), transparent 28%, transparent 72%, rgba(3,10,22,.9))"
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <Text size={22} color="#8BDFFF">PERoot MOTION ENGINE</Text>
          <Text size={19} color="#A7BCD0">WORK LIFE • 2026</Text>
        </div>

        <div style={{
          transform: `translateY(${(1 - enter) * 35}px)`,
          opacity: enter,
          marginTop: 170
        }}>
          <div style={{
            fontSize: 58,
            lineHeight: 1.2,
            fontWeight: 900,
            color: data.accent,
            textShadow: `0 0 25px ${data.accent}66`
          }}>
            {data.title}
          </div>
        </div>

        <div style={{ marginBottom: 100 }}>
          <div style={{
            minHeight: 150,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(3,12,27,.92)",
            borderLeft: `7px solid ${data.accent}`,
            padding: "28px 30px",
            borderRadius: 12,
            fontSize: 34,
            lineHeight: 1.4,
            color: "white",
            fontWeight: 700,
            textAlign: "center",
            opacity: activeSubtitle ? 1 : 0
          }}>
            {activeSubtitle?.text ?? ""}
          </div>

          <div style={{
            marginTop: 25,
            height: 7,
            backgroundColor: "#23364C",
            borderRadius: 5,
            overflow: "hidden"
          }}>
            <div style={{
              width: `${Math.min(100, frame / TOTAL_FRAMES * 100)}%`,
              height: "100%",
              backgroundColor: data.accent,
              borderRadius: 5
            }} />
          </div>
        </div>
      </AbsoluteFill>

      <Audio src={staticFile("peroot-demo-music.wav")} volume={0.25} loop />
      <Audio src={staticFile("peroot-demo-narration.wav")} volume={1} />
    </AbsoluteFill>
  );
}

export const RemotionRoot = () => (
  <>
    <Composition
      id="PERoot-Video"
      component={withWatermark(WorkAnxiety2026)}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <ProjectComposition />
    <CharacterSheetComposition />
  </>
);

export default RemotionRoot;

