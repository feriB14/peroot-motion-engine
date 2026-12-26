export type CharacterPose = {
  leftArm: number;
  rightArm: number;
  leftLeg: number;
  rightLeg: number;
  bodyRotation: number;
};

export type CharacterExpression =
  | "neutral"
  | "happy"
  | "sad"
  | "angry"
  | "surprised";

export const CHARACTER_POSES: Record<string, CharacterPose> = {
  idle: {
    leftArm: 15,
    rightArm: -15,
    leftLeg: 0,
    rightLeg: 0,
    bodyRotation: 0,
  },

  walking: {
    leftArm: -30,
    rightArm: 30,
    leftLeg: 25,
    rightLeg: -25,
    bodyRotation: 0,
  },

  running: {
    leftArm: -65,
    rightArm: 65,
    leftLeg: 45,
    rightLeg: -45,
    bodyRotation: -8,
  },

  waving: {
    leftArm: 15,
    rightArm: -110,
    leftLeg: 0,
    rightLeg: 0,
    bodyRotation: 0,
  },

  pointing: {
    leftArm: 15,
    rightArm: -85,
    leftLeg: 0,
    rightLeg: 0,
    bodyRotation: 0,
  },

  surprised: {
    leftArm: -75,
    rightArm: 75,
    leftLeg: 0,
    rightLeg: 0,
    bodyRotation: 0,
  },
};
