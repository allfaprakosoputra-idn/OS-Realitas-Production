export type CharacterPreset =
  | "generic" | "chef" | "sailor" | "captain" | "cowboy" | "sheriff"
  | "student" | "scientist" | "office-worker" | "doctor" | "soldier"
  | "bartender" | "mechanic" | "astronaut" | "medieval" | "sports";

export type Wardrobe =
  | "casual" | "chef" | "sailor" | "captain" | "western" | "sheriff"
  | "student" | "lab-coat" | "office" | "medical" | "uniform"
  | "armor" | "sports" | "mechanic" | "astronaut" | "medieval" | "bartender";

export type CharacterHat =
  | "none" | "chef" | "captain" | "sailor" | "cowboy" | "cap" | "beanie"
  | "helmet" | "hardhat" | "hood" | "crown";

export type CharacterHair = "none" | "short" | "side-part" | "long" | "curly" | "messy" | "bun";
export type CharacterExpression =
  | "neutral" | "deadpan" | "friendly" | "happy" | "stern" | "angry"
  | "sad" | "surprised" | "thinking" | "laugh" | "tired";
export type CharacterAction = "idle" | "walk" | "run" | "point" | "offer" | "react" | "sit";
export type CharacterPose = "neutral" | "hands-on-hips" | "arms-crossed" | "thinking" | "presenting";
export type CharacterAccessory =
  | "none" | "glasses" | "round-glasses" | "scarf" | "tie" | "badge"
  | "headset" | "backpack" | "medal" | "necklace";

export type IllustratedCharacterOptions = {
  frame: number;
  preset?: CharacterPreset;
  wardrobe?: Wardrobe;
  expression?: CharacterExpression;
  action?: CharacterAction;
  pose?: CharacterPose;
  hat?: CharacterHat;
  hair?: CharacterHair;
  facialHair?: "none" | "mustache" | "beard" | "stubble";
  accessory?: CharacterAccessory;
  skinColor?: string;
  hairColor?: string;
  outfitColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  pantsColor?: string;
  shoeColor?: string;
  outlineColor?: string;
  outlineWidth?: number;
  seed?: number;
};

export const CHARACTER_PALETTES: Record<CharacterPreset, {
  outfit: string;
  secondary: string;
  accent: string;
  pants: string;
  hat: CharacterHat;
  hair: CharacterHair;
  facialHair: "none" | "mustache" | "beard" | "stubble";
  skin: string;
}> = {
  generic: {"outfit":"#287f86","secondary":"#eee9df","accent":"#e5bd51","pants":"#303748","hat":"none","hair":"short","facialHair":"none","skin":"#f2d8c4"},
  chef: {"outfit":"#f5f0e6","secondary":"#e7e2d7","accent":"#d9aa4c","pants":"#4b4c54","hat":"chef","hair":"none","facialHair":"none","skin":"#f2d8c4"},
  sailor: {"outfit":"#f2eee4","secondary":"#243e70","accent":"#d34b3e","pants":"#294373","hat":"sailor","hair":"none","facialHair":"none","skin":"#efcfb4"},
  captain: {"outfit":"#243e70","secondary":"#e9e2d4","accent":"#d8ad4d","pants":"#25324a","hat":"captain","hair":"none","facialHair":"mustache","skin":"#edc9a9"},
  cowboy: {"outfit":"#a97850","secondary":"#32b89e","accent":"#e5bd51","pants":"#3c3441","hat":"cowboy","hair":"none","facialHair":"mustache","skin":"#f1f0f4"},
  sheriff: {"outfit":"#785342","secondary":"#3e857b","accent":"#d9b252","pants":"#383b49","hat":"cowboy","hair":"none","facialHair":"mustache","skin":"#f1d4bc"},
  student: {"outfit":"#208b82","secondary":"#f2ede2","accent":"#e5bd51","pants":"#364259","hat":"none","hair":"short","facialHair":"none","skin":"#f3d9c5"},
  scientist: {"outfit":"#eeeae1","secondary":"#288b83","accent":"#4c86bc","pants":"#394251","hat":"none","hair":"side-part","facialHair":"none","skin":"#edd0ba"},
  "office-worker": {"outfit":"#344b70","secondary":"#f0e8da","accent":"#c95655","pants":"#303747","hat":"none","hair":"side-part","facialHair":"none","skin":"#efd1b8"},
  doctor: {"outfit":"#f0eee8","secondary":"#68a9b5","accent":"#4d8f9d","pants":"#37414e","hat":"none","hair":"short","facialHair":"none","skin":"#f1d7c3"},
  soldier: {"outfit":"#667044","secondary":"#d2c5a2","accent":"#c4a45e","pants":"#454b39","hat":"helmet","hair":"none","facialHair":"none","skin":"#eac8aa"},
  bartender: {"outfit":"#44333b","secondary":"#e8dfce","accent":"#c88f50","pants":"#342d37","hat":"none","hair":"short","facialHair":"none","skin":"#f1d5c0"},
  mechanic: {"outfit":"#315b77","secondary":"#d6d2c7","accent":"#e2a54d","pants":"#34404c","hat":"cap","hair":"none","facialHair":"stubble","skin":"#eac8aa"},
  astronaut: {"outfit":"#e5e8e9","secondary":"#344d70","accent":"#d45c4e","pants":"#c6cbd0","hat":"helmet","hair":"none","facialHair":"none","skin":"#f1d6c1"},
  medieval: {"outfit":"#784449","secondary":"#d6c5a3","accent":"#d8b453","pants":"#4b3e43","hat":"none","hair":"long","facialHair":"none","skin":"#f0d4bd"},
  sports: {"outfit":"#277f8d","secondary":"#ece9e1","accent":"#e3be54","pants":"#29364a","hat":"cap","hair":"none","facialHair":"none","skin":"#efcfb5"},
};

export const WARDROBE_PALETTES: Record<Wardrobe, {
  outfit: string;
  secondary: string;
  accent: string;
}> = {
  casual: {outfit:"#287f86",secondary:"#eee9df",accent:"#e5bd51"},
  chef: {outfit:"#f5f0e6",secondary:"#e7e2d7",accent:"#d9aa4c"},
  sailor: {outfit:"#f2eee4",secondary:"#243e70",accent:"#d34b3e"},
  captain: {outfit:"#243e70",secondary:"#e9e2d4",accent:"#d8ad4d"},
  western: {outfit:"#a97850",secondary:"#32b89e",accent:"#e5bd51"},
  sheriff: {outfit:"#785342",secondary:"#3e857b",accent:"#d9b252"},
  student: {outfit:"#208b82",secondary:"#f2ede2",accent:"#e5bd51"},
  "lab-coat": {outfit:"#eeeae1",secondary:"#288b83",accent:"#4c86bc"},
  office: {outfit:"#344b70",secondary:"#f0e8da",accent:"#c95655"},
  medical: {outfit:"#f0eee8",secondary:"#68a9b5",accent:"#4d8f9d"},
  uniform: {outfit:"#667044",secondary:"#d2c5a2",accent:"#c4a45e"},
  armor: {outfit:"#6c454b",secondary:"#a6a9a6",accent:"#d4ad55"},
  sports: {outfit:"#277f8d",secondary:"#ece9e1",accent:"#e3be54"},
  mechanic: {outfit:"#315b77",secondary:"#d6d2c7",accent:"#e2a54d"},
  astronaut: {outfit:"#e5e8e9",secondary:"#344d70",accent:"#d45c4e"},
  medieval: {outfit:"#784449",secondary:"#d6c5a3",accent:"#d8b453"},
  bartender: {outfit:"#44333b",secondary:"#e8dfce",accent:"#c88f50"},
  "sheriff": {outfit:"#785342",secondary:"#3e857b",accent:"#d9b252"},
};

export const WARDROBE_HATS: Record<Wardrobe, CharacterHat> = {
  casual:"none",
  chef:"chef",
  sailor:"sailor",
  captain:"captain",
  western:"cowboy",
  sheriff:"cowboy",
  student:"none",
  "lab-coat":"none",
  office:"none",
  medical:"none",
  uniform:"helmet",
  armor:"none",
  sports:"cap",
  mechanic:"cap",
  astronaut:"helmet",
  medieval:"none",
  bartender:"none",
};

const W = 600;
const H = 1000;
const DEFAULT_INK = "#241b28";
const DEFAULT_SKIN = "#f2d8c4";

type Point = [number, number];

const path = (
  ctx: CanvasRenderingContext2D,
  points: Point[],
  fill?: string,
  stroke = DEFAULT_INK,
  lineWidth = 8,
  close = false,
) => {
  if (points.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  if (close) ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  }
};

const rounded = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, width: number, height: number, radius: number,
  fill: string, stroke: string, lineWidth: number,
) => {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = "round";
    ctx.stroke();
  }
};

const dot = (ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, fill: string, stroke = "") => {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = Math.max(2, radius * 0.3);
    ctx.stroke();
  }
};

const drawHeadwear = (ctx: CanvasRenderingContext2D, kind: CharacterHat, ink: string, accent: string) => {
  if (kind === "none") return;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  if (kind === "cowboy") {
    path(ctx, [[80,292],[145,282],[218,276],[300,282],[382,276],[455,282],[520,292],[474,314],[388,307],[300,304],[212,307],[126,314]], "#f2dfb2", ink, 10, true);
    ctx.beginPath();
    ctx.moveTo(220,286);
    ctx.quadraticCurveTo(215,245,228,206);
    ctx.quadraticCurveTo(238,171,269,176);
    ctx.quadraticCurveTo(300,192,331,176);
    ctx.quadraticCurveTo(362,171,372,206);
    ctx.quadraticCurveTo(385,246,380,286);
    ctx.quadraticCurveTo(335,300,300,294);
    ctx.quadraticCurveTo(258,300,220,286);
    ctx.closePath();
    const g=ctx.createLinearGradient(220,180,380,300);
    g.addColorStop(0,"#fff1c9");g.addColorStop(0.6,"#e4cd91");g.addColorStop(1,"#b99b68");
    ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=10;ctx.stroke();
    path(ctx,[[238,276],[362,276]],undefined,"#674b37",13);
  } else if (kind === "chef") {
    rounded(ctx,222,228,156,78,28,"#fffdf8",ink,10);
    dot(ctx,250,224,35,"#fffdf8",ink);dot(ctx,300,205,43,"#fffdf8",ink);dot(ctx,350,224,35,"#fffdf8",ink);
    rounded(ctx,220,279,160,23,9,"#e7e0d4",ink,6);
  } else if (kind === "captain" || kind === "sailor") {
    path(ctx,[[205,284],[218,244],[264,224],[338,224],[382,244],[394,284]],kind==="captain"?"#233e70":"#304c83",ink,10,true);
    path(ctx,[[178,291],[422,291],[390,310],[210,310]],"#253d70",ink,9,true);
    path(ctx,[[281,266],[300,251],[319,266]],undefined,accent,6);
  } else if (kind === "cap") {
    ctx.beginPath();ctx.ellipse(300,266,87,46,0,Math.PI,Math.PI*2);ctx.lineTo(387,276);ctx.quadraticCurveTo(300,310,213,276);ctx.closePath();
    ctx.fillStyle=accent;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=9;ctx.stroke();
    path(ctx,[[300,236],[300,280]],undefined,ink,4);
  } else if (kind === "beanie") {
    rounded(ctx,224,222,152,79,52,accent,ink,9);
    path(ctx,[[230,279],[370,279]],undefined,ink,7);
  } else if (kind === "helmet" || kind === "hardhat") {
    ctx.beginPath();ctx.ellipse(300,264,91,52,0,Math.PI,Math.PI*2);ctx.lineTo(397,281);ctx.quadraticCurveTo(300,300,203,281);ctx.closePath();
    ctx.fillStyle=kind==="helmet"?"#77836a":"#e5c451";ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=10;ctx.stroke();
    path(ctx,[[300,219],[300,281]],undefined,kind==="helmet"?"#535f49":"#bc8d2e",5);
  } else if (kind === "hood") {
    ctx.beginPath();ctx.ellipse(300,300,130,119,0,Math.PI,Math.PI*2);
    ctx.lineTo(420,390);ctx.quadraticCurveTo(300,435,180,390);ctx.closePath();
    ctx.fillStyle="#51526a";ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=10;ctx.stroke();
  } else if (kind === "crown") {
    path(ctx,[[213,276],[224,205],[264,248],[300,187],[337,248],[376,205],[387,276]],"#d6b14e",ink,10,true);
    rounded(ctx,213,270,174,34,7,"#d6b14e",ink,7);
    dot(ctx,300,276,13,"#a94c55",ink);
  }
};

const drawHair = (ctx: CanvasRenderingContext2D, kind: CharacterHair, color: string, ink: string) => {
  if (kind === "none") return;
  ctx.fillStyle=color;ctx.strokeStyle=ink;ctx.lineWidth=9;ctx.lineJoin="round";
  if (kind === "short" || kind === "side-part" || kind === "messy") {
    ctx.beginPath();ctx.moveTo(191,340);
    ctx.quadraticCurveTo(176,235,247,220);
    ctx.quadraticCurveTo(322,184,386,251);
    ctx.quadraticCurveTo(415,288,408,345);
    if (kind==="messy") {
      ctx.lineTo(375,318);ctx.lineTo(347,286);ctx.lineTo(319,324);ctx.lineTo(287,280);ctx.lineTo(255,329);ctx.lineTo(220,312);
    } else if (kind==="side-part") {
      ctx.quadraticCurveTo(319,271,252,294);
      ctx.quadraticCurveTo(219,309,191,340);
    } else {
      ctx.quadraticCurveTo(275,303,240,326);
      ctx.quadraticCurveTo(213,318,191,340);
    }
    ctx.closePath();ctx.fill();ctx.stroke();
  } else if (kind === "long") {
    ctx.beginPath();ctx.moveTo(188,340);
    ctx.quadraticCurveTo(177,228,267,216);
    ctx.quadraticCurveTo(376,205,409,321);
    ctx.lineTo(422,526);ctx.quadraticCurveTo(393,548,377,505);
    ctx.lineTo(368,347);ctx.quadraticCurveTo(288,300,220,348);
    ctx.lineTo(212,515);ctx.quadraticCurveTo(183,532,177,490);
    ctx.closePath();ctx.fill();ctx.stroke();
  } else if (kind === "curly") {
    for (const [x,y,r] of [[220,270,38],[268,238,42],[316,231,43],[362,265,40],[203,318,32],[395,322,32]] as number[][]) {
      dot(ctx,x,y,r,color,ink);
    }
  } else if (kind === "bun") {
    ctx.beginPath();ctx.ellipse(300,258,98,65,0,Math.PI,Math.PI*2);ctx.fill();ctx.stroke();
    dot(ctx,391,230,39,color,ink);
  }
};

const drawFace = (
  ctx: CanvasRenderingContext2D,
  expression: CharacterExpression,
  frame: number,
  ink: string,
) => {
  const blink = frame % 97 >= 93;
  const eyeY = 365;
  const eyeMode = expression === "surprised";
  for (const x of [258,342]) {
    if (eyeMode) {
      ctx.beginPath();ctx.ellipse(x,eyeY,10,15,0,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill();
    } else {
      ctx.beginPath();ctx.ellipse(x,eyeY,12,blink?1.5:8,0,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill();
    }
  }
  if (expression==="angry") {
    path(ctx,[[235,337],[270,348]],undefined,ink,8);
    path(ctx,[[330,348],[365,337]],undefined,ink,8);
  } else if (expression==="sad") {
    path(ctx,[[236,337],[270,330]],undefined,ink,7);
    path(ctx,[[330,330],[364,337]],undefined,ink,7);
  } else if (expression==="surprised") {
    path(ctx,[[235,331],[270,322]],undefined,ink,7);
    path(ctx,[[330,322],[365,331]],undefined,ink,7);
  } else {
    path(ctx,[[238,337],[270,341]],undefined,ink,7);
    path(ctx,[[330,341],[362,337]],undefined,ink,7);
  }

  if (expression==="surprised" || expression==="laugh") {
    ctx.beginPath();ctx.ellipse(300,431,expression==="laugh"?18:11,expression==="laugh"?17:15,0,0,Math.PI*2);
    ctx.fillStyle="#57252e";ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=4;ctx.stroke();
  } else if (expression==="happy" || expression==="friendly") {
    path(ctx,[[279,434],[300,442],[321,434]],undefined,ink,6);
  } else if (expression==="sad") {
    path(ctx,[[280,443],[300,435],[320,443]],undefined,ink,6);
  } else if (expression==="thinking") {
    path(ctx,[[283,438],[300,439],[314,435]],undefined,ink,6);
  } else {
    path(ctx,[[280,439],[300,440],[320,439]],undefined,ink,6);
  }
};

const drawFacialHair = (ctx: CanvasRenderingContext2D, kind: "none"|"mustache"|"beard"|"stubble", color: string, ink: string) => {
  if (kind==="none") return;
  if (kind==="mustache") {
    ctx.beginPath();ctx.moveTo(300,414);
    ctx.bezierCurveTo(282,397,253,400,246,422);
    ctx.bezierCurveTo(259,440,284,437,300,422);
    ctx.bezierCurveTo(316,437,341,440,354,422);
    ctx.bezierCurveTo(347,400,318,397,300,414);ctx.closePath();
    ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.stroke();
  } else if (kind==="beard") {
    ctx.beginPath();ctx.moveTo(200,414);ctx.quadraticCurveTo(208,495,300,506);
    ctx.quadraticCurveTo(392,495,400,414);ctx.quadraticCurveTo(367,448,300,455);
    ctx.quadraticCurveTo(233,448,200,414);ctx.closePath();
    ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=7;ctx.stroke();
  } else {
    for (let row=0;row<3;row++) for(let col=-4;col<=4;col++) if((row+col)%2===0) dot(ctx,300+col*13,423+row*12,2.4,color);
  }
};

const drawWardrobe = (
  ctx: CanvasRenderingContext2D,
  wardrobe: Wardrobe,
  outfit: string,
  secondary: string,
  accent: string,
  ink: string,
) => {
  // The base torso silhouette never changes: outfit identity is carried by graphic layers.
  ctx.beginPath();ctx.moveTo(242,484);
  ctx.quadraticCurveTo(300,454,358,484);
  ctx.quadraticCurveTo(388,514,375,681);
  ctx.quadraticCurveTo(300,712,225,681);
  ctx.quadraticCurveTo(212,514,242,484);
  ctx.closePath();ctx.fillStyle=outfit;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=10;ctx.stroke();

  if (wardrobe==="western" || wardrobe==="sheriff" || wardrobe==="bartender" || wardrobe==="office" || wardrobe==="mechanic" || wardrobe==="medieval") {
    path(ctx,[[249,484],[290,510],[274,570],[234,516]],secondary,ink,5,true);
    path(ctx,[[351,484],[310,510],[326,570],[366,516]],secondary,ink,5,true);
    path(ctx,[[246,552],[239,664]],undefined,accent,5);
    path(ctx,[[354,552],[361,664]],undefined,accent,5);
  }

  if (wardrobe==="chef") {
    path(ctx,[[261,488],[300,517],[339,488]],undefined,secondary,9);
    for(const y of [535,570,605,640]) dot(ctx,308,y,6,accent,ink);
    rounded(ctx,230,602,40,46,3,secondary,ink,5);
  } else if (wardrobe==="sailor" || wardrobe==="captain") {
    path(ctx,[[255,483],[300,535],[345,483]],secondary,ink,7,true);
    path(ctx,[[286,522],[300,546],[314,522]],accent,ink,3,true);
    path(ctx,[[224,643],[376,643]],undefined,accent,7);
  } else if (wardrobe==="student" || wardrobe==="casual") {
    rounded(ctx,254,610,92,38,18,secondary,ink,4);
    path(ctx,[[300,494],[300,550]],undefined,accent,4);
  } else if (wardrobe==="lab-coat" || wardrobe==="medical") {
    path(ctx,[[258,483],[294,514],[279,682],[229,682]],secondary,ink,6,true);
    path(ctx,[[342,483],[306,514],[321,682],[371,682]],secondary,ink,6,true);
    path(ctx,[[296,520],[300,678]],undefined,accent,4);
    rounded(ctx,238,585,36,42,2,secondary,ink,4);
    rounded(ctx,326,585,36,42,2,secondary,ink,4);
    path(ctx,[[260,480],[300,517],[340,480]],undefined,accent,6);
  } else if (wardrobe==="office") {
    path(ctx,[[280,489],[300,532],[320,489]],secondary,ink,5,true);
    path(ctx,[[300,526],[300,644]],undefined,accent,7);
    rounded(ctx,330,574,28,45,3,secondary,ink,4);
  } else if (wardrobe==="uniform" || wardrobe==="sports") {
    path(ctx,[[235,532],[365,532]],undefined,accent,9);
    path(ctx,[[248,490],[281,511]],undefined,secondary,7);
    path(ctx,[[352,490],[319,511]],undefined,secondary,7);
    if(wardrobe==="uniform") rounded(ctx,326,574,38,43,3,secondary,ink,4);
  } else if (wardrobe==="armor") {
    path(ctx,[[247,499],[300,474],[353,499],[367,628],[300,656],[233,628]],secondary,ink,8,true);
    path(ctx,[[300,478],[300,649]],undefined,accent,5);
    rounded(ctx,270,570,60,42,8,accent,ink,4);
  } else if (wardrobe==="astronaut") {
    rounded(ctx,244,492,112,177,30,secondary,ink,7);
    rounded(ctx,265,535,70,45,9,"#294a69",ink,4);
    rounded(ctx,252,610,34,34,5,accent,ink,4);
    dot(ctx,341,625,9,accent,ink);
  } else if (wardrobe==="mechanic") {
    rounded(ctx,321,564,44,48,3,secondary,ink,4);
    path(ctx,[[255,492],[270,532]],undefined,accent,6);
  } else if (wardrobe==="medieval") {
    path(ctx,[[244,507],[300,530],[356,507],[346,665],[254,665]],secondary,ink,5,true);
    rounded(ctx,280,632,40,18,3,accent,ink,3);
  }

  if (wardrobe==="western" || wardrobe==="sheriff") {
    path(ctx,[[218,681],[382,681]],undefined,"#4b3430",16);
    rounded(ctx,285,666,30,28,4,accent,ink,5);
    rounded(ctx,292,672,16,15,2,"#65482f",ink,2);
  } else if (wardrobe==="captain") {
    rounded(ctx,286,665,28,22,3,accent,ink,4);
  } else if (wardrobe==="bartender") {
    rounded(ctx,326,600,40,54,3,secondary,ink,5);
  }
};

export const drawIllustratedCharacter = (
  canvas: HTMLCanvasElement,
  options: IllustratedCharacterOptions,
) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas context is unavailable");
  const preset=options.preset??"generic";
  const base=CHARACTER_PALETTES[preset];
  const wardrobe=options.wardrobe??(
    preset==="chef"?"chef":
    preset==="sailor"?"sailor":
    preset==="captain"?"captain":
    preset==="cowboy"?"western":
    preset==="sheriff"?"sheriff":
    preset==="scientist"?"lab-coat":
    preset==="office-worker"?"office":
    preset==="doctor"?"medical":
    preset==="soldier"?"uniform":
    preset==="bartender"?"bartender":
    preset==="mechanic"?"mechanic":
    preset==="astronaut"?"astronaut":
    preset==="medieval"?"medieval":
    preset==="sports"?"sports":"casual"
  );
  const wardrobePalette=WARDROBE_PALETTES[wardrobe];
  const ink=options.outlineColor??DEFAULT_INK;
  const lineWidth=options.outlineWidth??10;
  const skin=options.skinColor??base.skin??DEFAULT_SKIN;
  const hair=options.hairColor??"#44322e";
  const outfit=options.outfitColor??wardrobePalette.outfit;
  const secondary=options.secondaryColor??wardrobePalette.secondary;
  const accent=options.accentColor??wardrobePalette.accent;
  const shoe=options.shoeColor??options.pantsColor??"#29252e";
  const hat=options.hat??WARDROBE_HATS[wardrobe];
  const hairStyle=options.hair??base.hair;
  const facialHair=options.facialHair??base.facialHair;
  const expression=options.expression??"deadpan";
  const action=options.action??"idle";
  const pose=options.pose??"neutral";
  const frame=options.frame+(options.seed??1)*0.7;
  const gait=action==="walk"||action==="run"?Math.sin(frame*(action==="run"?0.48:0.27)):0;
  const stride=action==="run"?34:action==="walk"?22:0;
  const bounce=action==="walk"||action==="run"?Math.abs(Math.sin(frame*(action==="run"?0.96:0.54)))*(action==="run"?8:4):Math.sin(frame*0.06)*1.2;

  ctx.clearRect(0,0,W,H);
  ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality="high";
  ctx.lineCap="round";ctx.lineJoin="round";

  // Backpack and rear straps sit behind the body silhouette.
  if(options.accessory==="backpack"){
    rounded(ctx,366,508,57,132,17,"#76513e",ink,8);
    rounded(ctx,375,526,39,49,9,"#a97850",ink,4);
  }

  ctx.save();
  ctx.translate(0,bounce);

  // Limbs are always thin ink strokes; only wardrobe changes.
  const leftLegX=266+gait*stride*0.6;
  const rightLegX=334-gait*stride*0.6;
  path(ctx,[[267,690],[leftLegX,928]],undefined,ink,lineWidth*0.92);
  path(ctx,[[333,690],[rightLegX,928]],undefined,ink,lineWidth*0.92);
  path(ctx,[[leftLegX-15,930],[leftLegX+17,930],[leftLegX+27,955],[leftLegX-25,955]],shoe,ink,6,true);
  path(ctx,[[rightLegX-15,930],[rightLegX+17,930],[rightLegX+27,955],[rightLegX-25,955]],shoe,ink,6,true);

  const swing=gait*(action==="run"?25:17);
  if(action==="point"){
    path(ctx,[[226,512],[197,568],[175,538]],undefined,ink,lineWidth);
    path(ctx,[[175,538],[153,518]],undefined,ink,lineWidth*0.62);
  } else if(pose==="thinking"){
    path(ctx,[[226,512],[202,566],[243,602]],undefined,ink,lineWidth);
    path(ctx,[[243,602],[258,455]],undefined,ink,lineWidth);
    dot(ctx,258,455,11,skin,ink);
    path(ctx,[[375,512],[397,574],[386,585]],undefined,ink,lineWidth);
  } else if(action==="offer" || pose==="presenting"){
    path(ctx,[[374,512],[411,553],[453,547]],undefined,ink,lineWidth);
    dot(ctx,458,546,12,skin,ink);
  } else if(action==="react"){
    path(ctx,[[225,512],[195,477],[213,434]],undefined,ink,lineWidth);
    path(ctx,[[375,512],[405,477],[387,434]],undefined,ink,lineWidth);
    dot(ctx,213,434,11,skin,ink);dot(ctx,387,434,11,skin,ink);
  } else if(pose==="hands-on-hips"){
    path(ctx,[[225,512],[197,570],[252,615]],undefined,ink,lineWidth);
    path(ctx,[[375,512],[403,570],[348,615]],undefined,ink,lineWidth);
    dot(ctx,252,615,12,skin,ink);dot(ctx,348,615,12,skin,ink);
  } else if(pose==="arms-crossed"){
    path(ctx,[[225,512],[246,572],[350,590]],undefined,ink,lineWidth);
    path(ctx,[[375,512],[354,572],[250,610]],undefined,ink,lineWidth);
    dot(ctx,350,590,11,skin,ink);dot(ctx,250,610,11,skin,ink);
  } else if(action==="walk"||action==="run"){
    path(ctx,[[225,512],[198,573+swing],[213,645]],undefined,ink,lineWidth);
    path(ctx,[[375,512],[402,573-swing],[382,645]],undefined,ink,lineWidth);
    dot(ctx,213,645,12,skin,ink);dot(ctx,382,645,12,skin,ink);
  } else {
    path(ctx,[[225,512],[205,574],[213,645]],undefined,ink,lineWidth);
    path(ctx,[[375,512],[397,574],[386,585]],undefined,ink,lineWidth);
    dot(ctx,213,645,12,skin,ink);dot(ctx,386,585,12,skin,ink);
  }

  drawWardrobe(ctx,wardrobe,outfit,secondary,accent,ink);

  // Small graphic accessory layers.
  if(options.accessory==="scarf"){
    path(ctx,[[268,487],[300,515],[333,487]],accent,ink,6,true);
    path(ctx,[[310,507],[324,576],[345,582]],accent,ink,5,true);
  } else if(options.accessory==="tie"){
    path(ctx,[[290,503],[310,503],[306,540],[300,554],[294,540]],accent,ink,4,true);
  } else if(options.accessory==="badge" || options.accessory==="medal"){
    dot(ctx,349,555,13,accent,ink);
    dot(ctx,349,555,5,"#f4e5c5");
  } else if(options.accessory==="headset"){
    path(ctx,[[215,315],[225,255],[300,225],[375,255],[385,315]],undefined,ink,8);
    rounded(ctx,202,323,28,54,10,"#33313b",ink,5);
    rounded(ctx,370,323,28,54,10,"#33313b",ink,5);
  } else if(options.accessory==="necklace"){
    path(ctx,[[260,488],[300,530],[340,488]],undefined,accent,5);
    dot(ctx,300,539,8,accent,ink);
  }

  // The head and facial geometry are intentionally invariant between roles.
  ctx.beginPath();
  ctx.ellipse(300,354,116,112,0,0,Math.PI*2);
  const headFill=ctx.createLinearGradient(250,248,340,478);
  headFill.addColorStop(0,"#fffefd");
  headFill.addColorStop(0.65,skin);
  headFill.addColorStop(1,"#d7d9e4");
  ctx.fillStyle=headFill;ctx.fill();
  ctx.strokeStyle=ink;ctx.lineWidth=lineWidth+1;ctx.stroke();

  drawHair(ctx,hairStyle,hair,ink);
  drawHeadwear(ctx,hat,ink,accent);
  if(options.accessory==="glasses" || options.accessory==="round-glasses"){
    for(const x of [258,342]){
      ctx.beginPath();
      if(options.accessory==="round-glasses") ctx.ellipse(x,365,22,20,0,0,Math.PI*2);
      else ctx.roundRect(x-23,346,46,36,7);
      ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.stroke();
    }
    path(ctx,[[280,364],[320,364]],undefined,ink,5);
  }
  drawFace(ctx,expression,options.frame,ink);
  if(facialHair!=="none") drawFacialHair(ctx,facialHair,hair,ink);

  ctx.restore();
};
