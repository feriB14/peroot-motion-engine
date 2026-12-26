import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import { activeProject } from "./generated/active-project";
import { NARRATION_DURATION, narrationSegments } from "./narration-timing";
import { buildVideoProject } from "./engines/project/ProjectPipeline";
import { ProjectVideo } from "./engines/project/ProjectVideo";
import { withWatermark } from "./engines/branding/Watermark";

const FPS = activeProject.fps || 30;
const narration = activeProject.narration.join(" ");

const result = buildVideoProject({
  title: activeProject.title,
  theme: activeProject.theme || activeProject.title,
  narration,
  targetDuration: Math.max(1, NARRATION_DURATION),
  fps: FPS,
  format: activeProject.format || "portrait",
});

if (!result.success || !result.project) {
  const details = result.errors.length
    ? result.errors.join("\\n- ")
    : "Pipeline tidak menghasilkan proyek.";

  console.error("[PERoot BUILD FAILED]", details);
  throw new Error(
    `[PERoot BUILD FAILED]\\n- ${details}`
  );
}

if (!result.success || !result.project) {
  throw new Error(
    `PERoot gagal membangun proyek: ${result.errors.join(" | ") || "proyek tidak terbentuk"}`
  );
}

if (!Number.isFinite(NARRATION_DURATION) || NARRATION_DURATION <= 0) {
  throw new Error("Durasi narasi tidak valid atau kosong.");
}

if (!narrationSegments.length) {
  throw new Error("Timestamp subtitle kosong. Proses render dihentikan.");
}

for (let index = 0; index < narrationSegments.length; index += 1) {
  const segment = narrationSegments[index];
  if (
    !segment.text?.trim() ||
    !Number.isFinite(segment.start) ||
    !Number.isFinite(segment.end) ||
    segment.start < 0 ||
    segment.end <= segment.start ||
    segment.end > NARRATION_DURATION + 2
  ) {
    throw new Error(`Timestamp subtitle tidak valid pada segmen ${index + 1}.`);
  }
  if (index > 0 && segment.start < narrationSegments[index - 1].start) {
    throw new Error("Urutan timestamp subtitle tidak kronologis.");
  }
}

const project = result.project;

const SubtitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;

  const current = narrationSegments.find(
    (segment) => seconds >= segment.start && seconds <= segment.end
  );

  if (!current) return null;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingLeft: 65,
        paddingRight: 65,
        paddingBottom: 260,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.78)",
          color: "#FFFFFF",
          fontSize: 43,
          fontWeight: 700,
          lineHeight: 1.35,
          textAlign: "center",
          padding: "16px 25px",
          borderRadius: 14,
          maxWidth: 950,
          fontFamily: "Arial, sans-serif",
        }}
      >
        {current.text}
      </div>
    </AbsoluteFill>
  );
};

const ProjectCompositionView: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#101827" }}>
      <ProjectVideo project={project} />

      <Audio
        src={staticFile("peroot-demo-music.wav")}
        volume={0.2}
        loop
      />

      <Audio
        src={staticFile("peroot-demo-narration.mp3")}
        volume={1}
      />

      <SubtitleOverlay />
    </AbsoluteFill>
  );
};

const TOTAL_FRAMES = Math.max(
  project.totalFrames,
  Math.ceil(NARRATION_DURATION * FPS) + 30
);

export const ProjectComposition = () => (
  <Composition
    id="PERoot-JSON-Project"
    component={withWatermark(ProjectCompositionView)}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
