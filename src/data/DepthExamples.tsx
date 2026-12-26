import {
  DepthEngine,
  DepthObject,
} from "../engines/depth/DepthEngine";
import {
  DEPTH_ANIMATION_PRESETS,
  DEPTH_SCENE_PRESETS,
  DEPTH_TRANSFORM_PRESETS,
} from "../engines/depth/DepthPresets";

export const DepthTitleExample = () => {
  return (
    <DepthEngine config={DEPTH_SCENE_PRESETS.cinematic}>
      <DepthObject id="depth-object-1"
        width={800}
        height={200}
        transform={DEPTH_TRANSFORM_PRESETS.background}
        style={{
          left: 240,
          top: 150,
          color: "#29B6F6",
          fontSize: 90,
          fontWeight: 800,
        }}
      >
        HISTORY
      </DepthObject>

      <DepthObject id="depth-object-2"
        width={800}
        height={200}
        animation={{
          ...DEPTH_ANIMATION_PRESETS.rotateReveal,
          startFrame: 20,
        }}
        style={{
          left: 240,
          top: 300,
          color: "#FFFFFF",
          fontSize: 65,
          fontWeight: 700,
          textShadow: "0 0 25px #00E5FF",
        }}
      >
        THE BEGINNING
      </DepthObject>
    </DepthEngine>
  );
};

export const DepthLayerExample = () => {
  return (
    <DepthEngine config={DEPTH_SCENE_PRESETS.futuristic}>
      <DepthObject id="depth-object-3"
        width={600}
        height={300}
        transform={DEPTH_TRANSFORM_PRESETS.background}
        style={{
          left: 340,
          top: 200,
          background: "#123456",
          border: "2px solid #29B6F6",
        }}
      />

      <DepthObject id="depth-object-4"
        width={400}
        height={200}
        transform={DEPTH_TRANSFORM_PRESETS.midground}
        style={{
          left: 440,
          top: 250,
          background: "#174A70",
          border: "2px solid #00E5FF",
        }}
      />

      <DepthObject id="depth-object-5"
        width={250}
        height={150}
        animation={{
          ...DEPTH_ANIMATION_PRESETS.pushForward,
          startFrame: 30,
        }}
        style={{
          left: 515,
          top: 275,
          background: "#00A8CC",
          color: "#FFFFFF",
          fontSize: 32,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        3D DEPTH
      </DepthObject>
    </DepthEngine>
  );
};
