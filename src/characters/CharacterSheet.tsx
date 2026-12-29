import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { PerootCharacter, PerootExpression, PerootPose } from "./PerootCharacter";

const poses: PerootPose[] = ["standing", "sitting", "walking", "leaning", "waving"];
const expressions: PerootExpression[] = ["neutral", "happy", "sad", "tired", "thinking", "surprised"];

function CharacterSheet() {
  const panel: React.CSSProperties = {
    background: "#F7F5F0", border: "2px solid #D9D5CC", borderRadius: 18,
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "space-between", padding: 14, overflow: "hidden",
  };
  const label: React.CSSProperties = {
    color: "#344255", fontSize: 20, fontWeight: 700, letterSpacing: 1,
    fontFamily: "Arial, sans-serif", textTransform: "uppercase",
  };
  return (
    <AbsoluteFill style={{ background: "#EEECE6", padding: 38, fontFamily: "Arial, sans-serif", color: "#202A38" }}>
      <div style={{ fontSize: 34, fontWeight: 800, height: 52 }}>PERoot — MASTER CHARACTER SHEET</div>
      <div style={{ fontSize: 17, color: "#647184", height: 30 }}>Satu karakter • satu desain • semua pose dan ekspresi konsisten</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, height: 650 }}>
        {poses.map((pose) => (
          <div key={pose} style={panel}>
            <div style={label}>{pose}</div>
            <PerootCharacter pose={pose} expression="neutral" width={190} height={500} />
          </div>
        ))}
      </div>
      <div style={{ fontSize: 23, fontWeight: 800, height: 36 }}>EKSPRESI WAJAH</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14, flex: 1, minHeight: 0 }}>
        {expressions.map((expression) => (
          <div key={expression} style={{ ...panel, justifyContent: "center", gap: 4 }}>
            <PerootCharacter pose="standing" expression={expression} width={115} height={185} />
            <div style={label}>{expression}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 14, color: "#647184", height: 24 }}>
        Identitas terkunci: rambut hitam • hoodie navy • kaos hitam • jeans gelap • sneakers hitam • jam tangan hitam
      </div>
    </AbsoluteFill>
  );
}

export const CharacterSheetComposition = () => (
  <Composition id="PERoot-Character-Sheet" component={CharacterSheet} durationInFrames={1} fps={30} width={1920} height={1080} />
);
