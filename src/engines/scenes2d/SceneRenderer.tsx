import { CinematicFX } from "./CinematicFX";
import React from "react";
import { OfficeScene } from "../assets2d/OfficeScene";
import { AssetRenderer } from "../assets2d/AssetRenderer";
import { getCharacter } from "../characters/CharacterCatalog";
import { CharacterRenderer } from "../characters/CharacterRenderer";
import type { ScenePlan } from "./SceneTypes";
import { CharacterActionEffects } from "../animation2d/CharacterActionEffects";
import { CharacterMotion } from "../animation2d/CharacterMotion";
import { SceneAtmosphere } from "../animation2d/SceneAtmosphere";
import { SceneCinematicOverlay } from "../animation2d/SceneCinematicOverlay";
import { NarrativeCueOverlay } from "../animation2d/NarrativeCueOverlay";
import { SceneInteractionOverlay } from "../animation2d/SceneInteractionOverlay";
import { CharacterInteraction } from "../animation2d/CharacterInteraction";

export interface SceneRendererProps {
  scene: ScenePlan;
  frame: number;
  fps?: number;
  width?: number;
  height?: number;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const smooth = (value: number) => {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  scene,
  frame,
  fps = 30,
  width = 1080,
  height = 1920,
}) => {
  const localFrame = Math.max(0, frame - scene.startFrame);
  const progress = clamp(localFrame / scene.durationFrames, 0, 1);
  const seconds = localFrame / fps;

  const fadeFrames = Math.min(18, Math.floor(scene.durationFrames / 4));
  let opacity = 1;

  if (scene.transition === "fade" && fadeFrames > 0) {
    const fadeIn = smooth(localFrame / fadeFrames);
    const fadeOut = smooth(
      (scene.durationFrames - localFrame) / fadeFrames
    );
    opacity = Math.min(fadeIn, fadeOut);
  }

  let cameraScale = 1;

  if (scene.camera === "medium") cameraScale = 1.12;
  if (scene.camera === "close-up") cameraScale = 1.32;

  if (scene.transition === "zoom") {
    cameraScale *= 1 + smooth(progress) * 0.08;
  }

  const cameraX = width / 2;
  const cameraY = height / 2;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        id="peroot-camera-layer"
        transform={`translate(${width / 2} ${height / 2}) scale(${
          /close|zoom|detail/i.test(String(scene.camera ?? ""))
            ? 1.045 + Math.sin(localFrame / 38) * 0.018
            : /wide/i.test(String(scene.camera ?? ""))
              ? 0.97
              : 1 + Math.sin(localFrame / 55) * 0.012
        }) translate(${-width / 2 + Math.sin(localFrame / 65) * 7} ${-height / 2 + Math.cos(localFrame / 75) * 5})`}
      >

      <rect width={width} height={height} fill="#101827" />

      <g opacity={opacity}>
        <g
          transform={`translate(${cameraX} ${cameraY}) scale(${cameraScale}) translate(${-cameraX} ${-cameraY})`}
        >
          {scene.resolved.background === "office" ? (
        <OfficeScene width={width} height={height} />
      ) : (
        <AssetRenderer
            assetId={scene.resolved.background}
            x={0}
            y={0}
            width={width}
            height={height}
          />
      )}

          {(scene.objects ?? []).map((object, index) => {
            const assetWidth =
              object.assetId === "village" || object.assetId === "road"
                ? width
                : undefined;

            return (
              <g
                key={`${object.assetId}-${index}`}
                transform={`translate(${object.x} ${object.y}) scale(${object.scale ?? 1})`}
              >
                <AssetRenderer
                  assetId={object.assetId}
                  x={0}
                  y={0}
                  width={assetWidth ?? undefined}
                  height={assetWidth ? height : undefined}
                  opacity={1}
                />
              </g>
            );
          })}

          {scene.resolved.characters.map((item, index) => {
            const character = getCharacter(item.characterId);
            if (!character) return null;

            const scale = item.scale ?? 1;
            const movement =
              item.pose === "walk"
                ? Math.sin(seconds * 7) * 18
                : item.pose === "run"
                  ? Math.sin(seconds * 12) * 35
                  : 0;

            const bounce =
              item.pose === "run"
                ? Math.abs(Math.sin(seconds * 12)) * 12
                : item.pose === "walk"
                  ? Math.abs(Math.sin(seconds * 7)) * 5
                  : item.pose === "idle"
                    ? Math.sin(seconds * 2) * 3
                    : 0;

            return (
              <g
                key={`${item.characterId}-${index}`}
                transform={`translate(${item.x + movement} ${item.y - bounce}) scale(${scale})`}
              >
                <g transform={`translate(0, ${Math.sin(localFrame / 5) * (scene.characters?.some(c => c.pose === "run") ? 10 : scene.characters?.some(c => c.pose === "walk") ? 6 : 2)})`}><CharacterMotion frame={localFrame} pose={item.pose ?? "idle"}><CharacterRenderer
                  character={character}
                  expression={item.expression ?? "neutral"}
                  pose={item.pose ?? "idle"}
                  width={200}
                  height={320}
                /></CharacterMotion></g>
              </g>
            );
          })}
        </g>
      </g>
    
      <CharacterActionEffects
        characters={scene.resolved.characters ?? []}
        frame={localFrame}
      />

      <SceneAtmosphere
        frame={localFrame}
        width={width}
        height={height}
      />

      </g>

      <SceneCinematicOverlay
        frame={localFrame}
        duration={scene.durationFrames}
        width={width}
        height={height}
        transition={String(scene.transition ?? "fade")}
      />

      <NarrativeCueOverlay
        characters={scene.resolved.characters ?? []}
        narration={scene.narration ?? ""}
        frame={localFrame}
      />

      <SceneInteractionOverlay
        characters={scene.resolved.characters ?? []}
        objects={scene.resolved.objects ?? []}
        narration={scene.narration ?? ""}
        frame={localFrame}
      />

      <CharacterInteraction
        characters={scene.resolved.characters ?? []}
        narration={scene.narration ?? ""}
        frame={localFrame}
      />

      <CinematicFX frame={frame} fps={fps} width={width} height={height} />
</svg>
  );
};
