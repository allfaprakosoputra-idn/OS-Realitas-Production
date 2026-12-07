import {
  CharacterAction,
  CharacterExpression,
  CharacterMouthShape,
  CharacterPose,
  CharacterHandPose,
} from "./paintStickman";

export type CharacterAnimationCue = {
  /** Inclusive start frame. */
  start: number;
  /** Exclusive end frame. */
  end: number;
  action?: CharacterAction;
  expression?: CharacterExpression;
  pose?: CharacterPose;
  mouthShape?: CharacterMouthShape;
  handPose?: CharacterHandPose;
};

/**
 * Returns the last matching cue. Later entries intentionally override earlier
 * entries, which makes it possible to define broad ranges and then add a short
 * expression or mouth override on top.
 */
export const resolveCharacterCue = (
  frame: number,
  cues: CharacterAnimationCue[] = [],
): CharacterAnimationCue | undefined => {
  let active: CharacterAnimationCue | undefined;
  for (const cue of cues) {
    if (frame >= cue.start && frame < cue.end) active = cue;
  }
  return active;
};
