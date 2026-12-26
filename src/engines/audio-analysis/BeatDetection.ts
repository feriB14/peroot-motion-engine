import {
  BeatDetectionConfig,
} from "./AudioAnalysisTypes";

export type BeatResult = {
  beat: boolean;
  strength: number;
};

export const detectBeats = (
  bassValues: number[],
  config: BeatDetectionConfig = {}
): BeatResult[] => {
  const sensitivity = Math.max(
    1,
    config.sensitivity ?? 1.45
  );

  const cooldown = Math.max(
    0,
    config.cooldownFrames ?? 8
  );

  const historySize = Math.max(
    4,
    config.historySize ?? 30
  );

  const results: BeatResult[] = [];
  const history: number[] = [];

  let lastBeatFrame = -cooldown;

  for (let frame = 0; frame < bassValues.length; frame++) {
    const current = Math.max(0, bassValues[frame] ?? 0);

    const average = history.length > 0
      ? history.reduce((sum, value) => sum + value, 0) /
        history.length
      : 0;

    const threshold = Math.max(
      0.08,
      average * sensitivity
    );

    const isBeat =
      current > threshold &&
      current > 0.12 &&
      frame - lastBeatFrame >= cooldown;

    const strength = isBeat
      ? Math.max(
          0,
          Math.min(
            1,
            (current - threshold) /
              Math.max(0.001, 1 - threshold)
          )
        )
      : 0;

    results.push({
      beat: isBeat,
      strength,
    });

    if (isBeat) {
      lastBeatFrame = frame;
    }

    history.push(current);

    if (history.length > historySize) {
      history.shift();
    }
  }

  return results;
};
