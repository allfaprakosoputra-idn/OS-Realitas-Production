export type ActingClip =
  | "pickup"
  | "place"
  | "handover-give"
  | "handover-receive"
  | "talk"
  | "explain"
  | "think"
  | "sit-down"
  | "stand-up";

export type ActingHandPose = "dot" | "open" | "grip" | "fist" | "point" | "pinch";

export type ActingState = {
  rootY: number;
  bodyLean: number;
  head: number;
  left_upper_arm: number;
  left_forearm: number;
  right_upper_arm: number;
  right_forearm: number;
  left_thigh: number;
  left_shin: number;
  right_thigh: number;
  right_shin: number;
  leftHand: ActingHandPose;
  rightHand: ActingHandPose;
  propOffset: [number, number, number];
  propOpacity: number;
  gaze: number;
  mouthOpen: number;
};

type Keyframe = {
  at: number;
  state: Partial<ActingState>;
};

const neutral: ActingState = {
  rootY: 0,
  bodyLean: 0,
  head: 0,
  left_upper_arm: 0,
  left_forearm: 0,
  right_upper_arm: 0,
  right_forearm: 0,
  left_thigh: 0,
  left_shin: 0,
  right_thigh: 0,
  right_shin: 0,
  leftHand: "dot",
  rightHand: "dot",
  propOffset: [0.045, -0.105, 0.12],
  propOpacity: 1,
  gaze: 0,
  mouthOpen: 0,
};

const clips: Record<ActingClip, Keyframe[]> = {
  pickup: [
    {at:0,state:{head:0.04,gaze:-0.1}},
    {at:0.2,state:{head:0.12,gaze:-0.25,bodyLean:0.06,right_upper_arm:0.28,right_forearm:0.3,rightHand:"open"}},
    {at:0.42,state:{head:0.18,gaze:-0.38,bodyLean:0.13,right_upper_arm:0.62,right_forearm:0.55,rightHand:"open",propOffset:[0.26,-0.3,0.08]}},
    {at:0.56,state:{head:0.1,gaze:-0.18,bodyLean:0.08,right_upper_arm:0.48,right_forearm:0.34,rightHand:"grip",propOffset:[0.18,-0.23,0.1]}},
    {at:0.8,state:{head:-0.02,gaze:0,bodyLean:0.02,right_upper_arm:0.28,right_forearm:0.18,rightHand:"grip",propOffset:[0.07,-0.13,0.12]}},
    {at:1,state:{head:0,gaze:0,right_upper_arm:0.16,right_forearm:0.08,rightHand:"grip",propOffset:[0.045,-0.105,0.12]}},
  ],
  place: [
    {at:0,state:{head:0,gaze:0,right_upper_arm:0.16,right_forearm:0.08,rightHand:"grip",propOffset:[0.045,-0.105,0.12]}},
    {at:0.3,state:{head:0.1,gaze:-0.18,bodyLean:0.07,right_upper_arm:0.42,right_forearm:0.38,rightHand:"grip",propOffset:[0.16,-0.2,0.1]}},
    {at:0.62,state:{head:0.16,gaze:-0.36,bodyLean:0.14,right_upper_arm:0.6,right_forearm:0.58,rightHand:"grip",propOffset:[0.27,-0.32,0.08]}},
    {at:0.78,state:{head:0.1,gaze:-0.3,right_upper_arm:0.55,right_forearm:0.54,rightHand:"open",propOffset:[0.29,-0.34,0.07]}},
    {at:1,state:{head:0,gaze:0,bodyLean:0,right_upper_arm:0,right_forearm:0,rightHand:"dot",propOffset:[0.29,-0.34,0.07]}},
  ],
  "handover-give": [
    {at:0,state:{head:0.02,right_upper_arm:0.1,right_forearm:0.1,rightHand:"grip",propOffset:[0.045,-0.105,0.12]}},
    {at:0.35,state:{head:-0.04,gaze:-0.12,right_upper_arm:0.45,right_forearm:0.28,rightHand:"grip"}},
    {at:0.72,state:{head:-0.02,gaze:-0.08,right_upper_arm:0.7,right_forearm:0.08,rightHand:"open"}},
    {at:1,state:{head:0.02,gaze:0,right_upper_arm:0.08,right_forearm:0.08,rightHand:"dot"}},
  ],
  "handover-receive": [
    {at:0,state:{head:0.04,gaze:-0.08,left_upper_arm:-0.08,left_forearm:0.12,leftHand:"open"}},
    {at:0.4,state:{head:0.08,gaze:-0.12,left_upper_arm:-0.52,left_forearm:0.08,leftHand:"open"}},
    {at:0.72,state:{head:-0.02,gaze:0,left_upper_arm:-0.45,left_forearm:0.16,leftHand:"grip"}},
    {at:1,state:{head:0,left_upper_arm:0,left_forearm:0,leftHand:"grip"}},
  ],
  talk: [
    {at:0,state:{head:0,bodyLean:0,mouthOpen:0}},
    {at:0.22,state:{head:-0.025,bodyLean:0.018,mouthOpen:1,right_upper_arm:0.04}},
    {at:0.48,state:{head:0.02,bodyLean:0.008,mouthOpen:0,left_upper_arm:-0.03}},
    {at:0.74,state:{head:-0.015,bodyLean:0.02,mouthOpen:1,right_upper_arm:0.03}},
    {at:1,state:{head:0,bodyLean:0,mouthOpen:0}},
  ],
  explain: [
    {at:0,state:{head:0,bodyLean:0,left_upper_arm:-0.08,left_forearm:0.1,leftHand:"open"}},
    {at:0.25,state:{head:-0.04,bodyLean:0.02,left_upper_arm:-0.54,left_forearm:-0.22,leftHand:"open"}},
    {at:0.5,state:{head:0.03,bodyLean:0.015,left_upper_arm:-0.7,left_forearm:-0.36,leftHand:"open"}},
    {at:0.76,state:{head:-0.035,bodyLean:0.02,left_upper_arm:-0.42,left_forearm:-0.1,leftHand:"open"}},
    {at:1,state:{head:0,bodyLean:0,left_upper_arm:0,left_forearm:0,leftHand:"dot"}},
  ],
  think: [
    {at:0,state:{head:0,gaze:0}},
    {at:0.28,state:{head:0.13,gaze:0.12,right_upper_arm:0.28,right_forearm:0.58,rightHand:"pinch"}},
    {at:0.68,state:{head:0.1,gaze:0.1,right_upper_arm:0.24,right_forearm:0.54,rightHand:"pinch"}},
    {at:1,state:{head:0,gaze:0,right_upper_arm:0,right_forearm:0,rightHand:"dot"}},
  ],
  "sit-down": [
    {at:0,state:{rootY:0,head:0,left_thigh:0,right_thigh:0,left_shin:0,right_shin:0}},
    {at:0.35,state:{rootY:-0.02,head:0.04,left_thigh:-0.25,right_thigh:0.25,left_shin:0.2,right_shin:-0.2}},
    {at:0.72,state:{rootY:-0.065,head:0.02,left_thigh:-0.8,right_thigh:0.8,left_shin:0.75,right_shin:-0.75}},
    {at:1,state:{rootY:-0.065,head:0,left_thigh:-0.8,right_thigh:0.8,left_shin:0.75,right_shin:-0.75}},
  ],
  "stand-up": [
    {at:0,state:{rootY:-0.065,head:0,left_thigh:-0.8,right_thigh:0.8,left_shin:0.75,right_shin:-0.75}},
    {at:0.35,state:{rootY:-0.055,head:-0.02,left_thigh:-0.65,right_thigh:0.65,left_shin:0.55,right_shin:-0.55}},
    {at:0.75,state:{rootY:-0.012,head:0.06,left_thigh:-0.1,right_thigh:0.1,left_shin:0.1,right_shin:-0.1}},
    {at:1,state:{rootY:0,head:0,left_thigh:0,right_thigh:0,left_shin:0,right_shin:0}},
  ],
};

const ease = (value: number): number => value * value * (3 - 2 * value);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

const interpolateState = (
  from: ActingState,
  to: Partial<ActingState>,
  progress: number,
): ActingState => {
  const result = {...from};
  for (const key of Object.keys(to) as (keyof ActingState)[]) {
    const a = from[key];
    const b = to[key];
    if (key === "leftHand" || key === "rightHand") {
      (result as any)[key] = progress < 0.5 ? a : b;
    } else if (key === "propOffset") {
      const start = a as [number, number, number];
      const end = b as [number, number, number];
      result.propOffset = [
        lerp(start[0], end[0], progress),
        lerp(start[1], end[1], progress),
        lerp(start[2], end[2], progress),
      ];
    } else {
      (result as any)[key] = lerp(a as number, b as number, progress);
    }
  }
  return result;
};

/** Resolve an acting clip to a deterministic frame state; no timers or imperative animation. */
export const getActingState = (
  clip: ActingClip,
  frame: number,
  durationInFrames = 90,
): ActingState => {
  const safeDuration = Math.max(1, durationInFrames);
  const normalized = Math.max(0, Math.min(1, frame / (safeDuration - 1)));
  const keyframes = clips[clip];
  let left = keyframes[0];
  let right = keyframes[keyframes.length - 1];

  for (let index = 0; index < keyframes.length - 1; index++) {
    if (normalized >= keyframes[index].at && normalized <= keyframes[index + 1].at) {
      left = keyframes[index];
      right = keyframes[index + 1];
      break;
    }
  }

  const span = Math.max(0.0001, right.at - left.at);
  const local = ease(Math.max(0, Math.min(1, (normalized - left.at) / span)));
  const leftState = interpolateState(neutral, left.state, 1);
  return interpolateState(leftState, right.state, local);
};
