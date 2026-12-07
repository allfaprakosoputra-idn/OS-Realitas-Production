export type ActingClip =
  | "pickup" | "place" | "handover-give" | "handover-receive"
  | "talk" | "explain" | "think" | "sit-down" | "stand-up";
export type ActingHandPose = "dot" | "open" | "grip" | "fist" | "point" | "pinch";
export type ActingState = {
  rootY:number; bodyLean:number; head:number;
  left_upper_arm:number; left_forearm:number; right_upper_arm:number; right_forearm:number;
  left_thigh:number; left_shin:number; right_thigh:number; right_shin:number;
  leftHand:ActingHandPose; rightHand:ActingHandPose;
  propOffset:[number,number,number]; propScale:number; gaze:number; mouthOpen:number;
};
type Keyframe={at:number;state:Partial<ActingState>};
const neutral:ActingState={
  rootY:0,bodyLean:0,head:0,left_upper_arm:0,left_forearm:0,right_upper_arm:0,right_forearm:0,
  left_thigh:0,left_shin:0,right_thigh:0,right_shin:0,leftHand:"dot",rightHand:"dot",
  propOffset:[0.045,-0.105,0.12],propScale:1,gaze:0,mouthOpen:0,
};
const clips:Record<ActingClip,Keyframe[]> = {
  pickup:[
    {at:0,state:{head:0.04,gaze:-0.1,propScale:0,propOffset:[0.18,-0.23,0.1]}},
    {at:0.2,state:{head:0.12,gaze:-0.25,bodyLean:0.06,right_upper_arm:0.28,right_forearm:0.3,rightHand:"open",propScale:0}},
    {at:0.42,state:{head:0.18,gaze:-0.38,bodyLean:0.13,right_upper_arm:0.62,right_forearm:0.55,rightHand:"open",propScale:0,propOffset:[0.18,-0.23,0.1]}},
    {at:0.56,state:{head:0.1,gaze:-0.18,bodyLean:0.08,right_upper_arm:0.48,right_forearm:0.34,rightHand:"grip",propScale:0,propOffset:[0.18,-0.23,0.1]}},
    {at:0.62,state:{right_upper_arm:0.42,right_forearm:0.28,rightHand:"grip",propScale:1,propOffset:[0.17,-0.275,0.11]}},
    {at:0.8,state:{head:-0.02,gaze:0,bodyLean:0.02,right_upper_arm:0.28,right_forearm:0.18,rightHand:"grip",propScale:1,propOffset:[0.07,-0.13,0.12]}},
    {at:1,state:{head:0,gaze:0,right_upper_arm:0.16,right_forearm:0.08,rightHand:"grip",propOffset:[0.045,-0.105,0.12]}},
  ],
  place:[
    {at:0,state:{head:0,gaze:0,right_upper_arm:0.16,right_forearm:0.08,rightHand:"grip",propOffset:[0.045,-0.105,0.12]}},
    {at:0.3,state:{head:0.1,gaze:-0.18,bodyLean:0.07,right_upper_arm:0.42,right_forearm:0.38,rightHand:"grip",propOffset:[0.16,-0.2,0.1]}},
    {at:0.62,state:{head:0.16,gaze:-0.36,bodyLean:0.14,right_upper_arm:0.6,right_forearm:0.58,rightHand:"grip",propOffset:[0.27,-0.32,0.08]}},
    {at:0.78,state:{head:0.1,gaze:-0.3,right_upper_arm:0.55,right_forearm:0.54,rightHand:"open",propOffset:[0.29,-0.34,0.07]}},
    {at:1,state:{head:0,gaze:0,bodyLean:0,right_upper_arm:0,right_forearm:0,rightHand:"dot",propOffset:[0.29,-0.34,0.07]}},
  ],
  "handover-give":[
    {at:0,state:{head:0.02,right_upper_arm:0.12,right_forearm:0.05,rightHand:"grip",propOffset:[0.045,-0.105,0.12]}},
    {at:0.28,state:{head:-0.04,gaze:0.08,bodyLean:0.035,right_upper_arm:0.78,right_forearm:-0.12,rightHand:"grip"}},
    {at:0.58,state:{head:-0.02,gaze:0.1,bodyLean:0.025,right_upper_arm:1.02,right_forearm:-0.28,rightHand:"grip"}},
    {at:0.76,state:{head:-0.02,gaze:0.1,right_upper_arm:1.02,right_forearm:-0.28,rightHand:"open"}},
    {at:1,state:{head:0.02,gaze:0,right_upper_arm:0.12,right_forearm:0.05,rightHand:"dot"}},
  ],
  "handover-receive":[
    {at:0,state:{head:0.04,gaze:-0.08,left_upper_arm:-0.08,left_forearm:0.12,leftHand:"open"}},
    {at:0.28,state:{head:0.08,gaze:-0.12,left_upper_arm:-0.72,left_forearm:0.1,leftHand:"open"}},
    {at:0.58,state:{head:-0.02,gaze:0,left_upper_arm:-1.0,left_forearm:0.24,leftHand:"open"}},
    {at:0.76,state:{head:-0.02,gaze:0,left_upper_arm:-1.0,left_forearm:0.24,leftHand:"grip"}},
    {at:1,state:{head:0,left_upper_arm:0,left_forearm:0,leftHand:"grip"}},
  ],
  talk:[
    {at:0,state:{head:0,bodyLean:0,mouthOpen:0}},
    {at:0.22,state:{head:-0.025,bodyLean:0.018,mouthOpen:1,right_upper_arm:0.04}},
    {at:0.48,state:{head:0.02,bodyLean:0.008,mouthOpen:0,left_upper_arm:-0.03}},
    {at:0.74,state:{head:-0.015,bodyLean:0.02,mouthOpen:1,right_upper_arm:0.03}},
    {at:1,state:{head:0,bodyLean:0,mouthOpen:0}},
  ],
  explain:[
    {at:0,state:{head:0,bodyLean:0,left_upper_arm:-0.08,left_forearm:0.1,leftHand:"open"}},
    {at:0.25,state:{head:-0.04,bodyLean:0.02,left_upper_arm:-0.54,left_forearm:-0.22,leftHand:"open"}},
    {at:0.5,state:{head:0.03,bodyLean:0.015,left_upper_arm:-0.7,left_forearm:-0.36,leftHand:"open"}},
    {at:0.76,state:{head:-0.035,bodyLean:0.02,left_upper_arm:-0.42,left_forearm:-0.1,leftHand:"open"}},
    {at:1,state:{head:0,bodyLean:0,left_upper_arm:0,left_forearm:0,leftHand:"dot"}},
  ],
  think:[
    {at:0,state:{head:0,gaze:0}},
    {at:0.28,state:{head:0.13,gaze:0.12,right_upper_arm:0.28,right_forearm:0.58,rightHand:"pinch"}},
    {at:0.68,state:{head:0.1,gaze:0.1,right_upper_arm:0.24,right_forearm:0.54,rightHand:"pinch"}},
    {at:1,state:{head:0,gaze:0,right_upper_arm:0,right_forearm:0,rightHand:"dot"}},
  ],
  "sit-down":[
    {at:0,state:{rootY:0,head:0,left_thigh:0,right_thigh:0,left_shin:0,right_shin:0}},
    {at:0.3,state:{rootY:-0.025,bodyLean:0.035,head:0.04,left_thigh:-0.22,right_thigh:0.22,left_shin:0.12,right_shin:-0.12}},
    {at:0.68,state:{rootY:-0.095,bodyLean:0.015,head:0.02,left_thigh:-0.92,right_thigh:0.92,left_shin:0.88,right_shin:-0.88}},
    {at:0.84,state:{rootY:-0.105,bodyLean:0,head:0,left_thigh:-0.92,right_thigh:0.92,left_shin:0.88,right_shin:-0.88}},
    {at:1,state:{rootY:-0.105,bodyLean:0,head:0,left_thigh:-0.92,right_thigh:0.92,left_shin:0.88,right_shin:-0.88}},
  ],
  "stand-up":[
    {at:0,state:{rootY:-0.105,head:0,left_thigh:-0.92,right_thigh:0.92,left_shin:0.88,right_shin:-0.88}},
    {at:0.35,state:{rootY:-0.07,head:-0.02,left_thigh:-0.65,right_thigh:0.65,left_shin:0.55,right_shin:-0.55}},
    {at:0.75,state:{rootY:-0.012,head:0.06,left_thigh:-0.1,right_thigh:0.1,left_shin:0.1,right_shin:-0.1}},
    {at:1,state:{rootY:0,head:0,left_thigh:0,right_thigh:0,left_shin:0,right_shin:0}},
  ],
};
const copyVector3=(v:[number,number,number]):[number,number,number]=>[v[0],v[1],v[2]];
const resolveKeyframes=(keyframes:Keyframe[])=>{
  let accumulated:ActingState={...neutral,propOffset:copyVector3(neutral.propOffset)};
  return keyframes.map(keyframe=>{
    accumulated={...accumulated,...keyframe.state,propOffset:copyVector3(keyframe.state.propOffset??accumulated.propOffset)};
    return {at:keyframe.at,state:{...accumulated,propOffset:copyVector3(accumulated.propOffset)}};
  });
};
const hermite=(a:number,b:number,m0:number,m1:number,t:number,span:number):number=>{
  const t2=t*t,t3=t2*t;
  const value=(2*t3-3*t2+1)*a+(t3-2*t2+t)*m0*span+(-2*t3+3*t2)*b+(t3-t2)*m1*span;
  return Math.max(Math.min(a,b),Math.min(Math.max(a,b),value));
};
const interpolateResolved=(frames:ReturnType<typeof resolveKeyframes>,leftIndex:number,p:number):ActingState=>{
  const left=frames[leftIndex],right=frames[leftIndex+1];
  const prev=frames[Math.max(0,leftIndex-1)],next=frames[Math.min(frames.length-1,leftIndex+2)];
  const span=Math.max(0.0001,right.at-left.at);
  const slope=(before:{at:number;state:ActingState},after:{at:number;state:ActingState},key:keyof ActingState):number=>{
    const elapsed=Math.max(0.0001,after.at-before.at);
    return (Number(after.state[key])-Number(before.state[key]))/elapsed;
  };
  const scalar=(key:keyof ActingState):number=>hermite(
    Number(left.state[key]),Number(right.state[key]),
    slope(prev,right,key),slope(left,next,key),p,span,
  );
  const vector=(axis:0|1|2):number=>hermite(
    left.state.propOffset[axis],right.state.propOffset[axis],
    (right.state.propOffset[axis]-prev.state.propOffset[axis])/Math.max(0.0001,right.at-prev.at),
    (next.state.propOffset[axis]-left.state.propOffset[axis])/Math.max(0.0001,next.at-left.at),
    p,span,
  );
  return {
    rootY:scalar("rootY"),bodyLean:scalar("bodyLean"),head:scalar("head"),
    left_upper_arm:scalar("left_upper_arm"),left_forearm:scalar("left_forearm"),
    right_upper_arm:scalar("right_upper_arm"),right_forearm:scalar("right_forearm"),
    left_thigh:scalar("left_thigh"),left_shin:scalar("left_shin"),
    right_thigh:scalar("right_thigh"),right_shin:scalar("right_shin"),
    // Discrete grip changes land on the authored keyframe, not halfway
    // through the approach segment (pickup, release and handover contact).
    leftHand:p<1?left.state.leftHand:right.state.leftHand,
    rightHand:p<1?left.state.rightHand:right.state.rightHand,
    propOffset:[vector(0),vector(1),vector(2)],
    propScale:scalar("propScale"),gaze:scalar("gaze"),mouthOpen:scalar("mouthOpen"),
  };
};
export const getActingState=(clip:ActingClip,frame:number,durationInFrames=90):ActingState=>{
  const normalized=Math.max(0,Math.min(1,frame/Math.max(1,durationInFrames-1)));
  const frames=resolveKeyframes(clips[clip]);
  let leftIndex=0;
  for(let i=0;i<frames.length-1;i++) if(normalized>=frames[i].at&&normalized<=frames[i+1].at){leftIndex=i;break;}
  const left=frames[leftIndex],right=frames[leftIndex+1];
  const span=Math.max(0.0001,right.at-left.at);
  const progress=Math.max(0,Math.min(1,(normalized-left.at)/span));
  return interpolateResolved(frames,leftIndex,progress);
};