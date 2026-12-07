export type CharacterBuild = "adult" | "stout" | "kid";
export type CharacterAction = "idle" | "walk" | "run" | "sit" | "point" | "react";
export type CharacterExpression =
  | "neutral"
  | "stern"
  | "smile"
  | "grin"
  | "laugh"
  | "nervous"
  | "shock"
  | "dazed"
  | "relief";
export type CharacterHairStyle = "none" | "short" | "side-part" | "messy" | "curly" | "long" | "cap";
export type CharacterFacialHair = "none" | "stubble" | "mustache" | "beard";
export type CharacterGlasses = "none" | "round" | "rectangular";
export type CharacterOutfit = "basic" | "hoodie" | "suit" | "uniform" | "lab-coat";
export type CharacterView = "front" | "three-quarter" | "side";
export type CharacterPose = "neutral" | "arms-crossed" | "hands-on-hips" | "thinking" | "presenting";
export type CharacterHandPose = "dot" | "open" | "fist" | "point";
export type CharacterMouthShape = "auto" | "closed" | "open" | "wide" | "round";

export type StickmanPaintOptions = {
  frame: number;
  seed?: number;
  build?: CharacterBuild;
  action?: CharacterAction;
  expression?: CharacterExpression;
  facing?: -1 | 0 | 1;
  lightAngle?: number;
  skinColor?: string;
  jacketColor?: string;
  pantsColor?: string;
  accentColor?: string;
  hairColor?: string;
  hairStyle?: CharacterHairStyle;
  facialHair?: CharacterFacialHair;
  glasses?: CharacterGlasses;
  outfit?: CharacterOutfit;
  view?: CharacterView;
  pose?: CharacterPose;
  mouthShape?: CharacterMouthShape;
  handPose?: CharacterHandPose;
};

type Point = [number, number];
type Blob = {
  a: number;
  b: number;
  nTop: number;
  nBot: number;
  egg: number;
  asym: number;
  noise: number;
  seed: number;
};

const W = 600;
const H = 1000;
const INK = "#241726";
const WHITE = "#fffdfb";
const MOUTH = "#54212a";
const SH_SKIN: [number, number, number] = [0.96, 0.86, 0.84];
const SH_WHITE: [number, number, number] = [0.92, 0.9, 0.96];
const SH_CLOTH: [number, number, number] = [0.64, 0.66, 0.74];

const BUILDS = {
  adult: {headA: 118, torso: 1.1, legs: 1.4, torsoWidth: 0.8},
  stout: {headA: 118, torso: 1.15, legs: 1.32, torsoWidth: 0.92},
  kid: {headA: 112, torso: 0.85, legs: 1.0, torsoWidth: 0.72},
} as const;

const random01 = (seed: number, key: number) => {
  const raw = Math.sin(seed * 127.1 + key * 311.7) * 43758.5453;
  return raw - Math.floor(raw);
};

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

const mixColor = (a: string, b: string, amount: number) => {
  const A = Number.parseInt(a.slice(1), 16);
  const B = Number.parseInt(b.slice(1), 16);
  const t = clamp01(amount);
  const channel = (shift: number) =>
    Math.round(((A >> shift) & 255) * (1 - t) + ((B >> shift) & 255) * t);
  return "rgb(" + channel(16) + "," + channel(8) + "," + channel(0) + ")";
};

const multiplyColor = (color: string, multiplier: [number, number, number]) => {
  const value = Number.parseInt(color.slice(1), 16);
  const red = Math.round(((value >> 16) & 255) * multiplier[0]);
  const green = Math.round(((value >> 8) & 255) * multiplier[1]);
  const blue = Math.round((value & 255) * multiplier[2]);
  return "rgb(" + red + "," + green + "," + blue + ")";
};

const createBlobPoints = (
  cx: number,
  cy: number,
  blob: Blob,
  count = 96,
): Point[] => {
  const phase2 = random01(blob.seed, 11) * Math.PI * 2;
  const phase3 = random01(blob.seed, 12) * Math.PI * 2;
  const phase4 = random01(blob.seed, 13) * Math.PI * 2;
  const points: Point[] = [];

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    const exponent = 2 / (sine < 0 ? blob.nTop : blob.nBot);
    let x = Math.sign(cosine) * Math.pow(Math.abs(cosine), exponent);
    const y = Math.sign(sine) * Math.pow(Math.abs(sine), exponent);
    x *= (1 + blob.egg * y) * (1 + blob.asym * Math.sign(x));

    const wobble =
      1 +
      blob.noise *
        (Math.cos(2 * angle + phase2) +
          0.7 * Math.cos(3 * angle + phase3) +
          0.5 * Math.cos(4 * angle + phase4));

    points.push([cx + blob.a * x * wobble, cy + blob.b * y * wobble]);
  }

  return points;
};

const tracePath = (
  context: CanvasRenderingContext2D,
  points: Point[],
  offsetX = 0,
  offsetY = 0,
) => {
  context.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) context.moveTo(x + offsetX, y + offsetY);
    else context.lineTo(x + offsetX, y + offsetY);
  });
  context.closePath();
};

const drawInkRing = (
  context: CanvasRenderingContext2D,
  points: Point[],
  baseWidth: number,
  thickAngle: number,
  color = INK,
) => {
  const count = points.length;
  let centerX = 0;
  let centerY = 0;
  for (const point of points) {
    centerX += point[0] / count;
    centerY += point[1] / count;
  }

  const outer: Point[] = [];
  const inner: Point[] = [];
  for (let i = 0; i < count; i++) {
    const point = points[i];
    const previous = points[(i + count - 1) % count];
    const next = points[(i + 1) % count];
    let nx = next[1] - previous[1];
    let ny = previous[0] - next[0];
    const length = Math.hypot(nx, ny) || 1;
    nx /= length;
    ny /= length;

    const angle = Math.atan2(point[1] - centerY, point[0] - centerX);
    const halfWidth =
      (baseWidth * (1 + 0.45 * Math.cos(angle - thickAngle))) / 2;

    outer.push([point[0] + nx * halfWidth, point[1] + ny * halfWidth]);
    inner.push([point[0] - nx * halfWidth, point[1] - ny * halfWidth]);
  }

  context.beginPath();
  const drawLoop = (ring: Point[]) => {
    ring.forEach(([x, y], index) => {
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.closePath();
  };
  drawLoop(outer);
  drawLoop(inner.reverse());
  context.fillStyle = color;
  context.fill("evenodd");
};

const drawShadedShape = (
  context: CanvasRenderingContext2D,
  points: Point[],
  base: string,
  shadow: string,
  lightAngle: number,
  radius: number,
  shift: number,
  softness: number,
) => {
  const dx = Math.cos(lightAngle) * shift * radius;
  const dy = Math.sin(lightAngle) * shift * radius;

  context.save();
  tracePath(context, points);
  context.clip();
  context.fillStyle = shadow;
  context.fillRect(0, 0, W, H);
  context.filter = "blur(" + (softness * radius).toFixed(1) + "px)";
  tracePath(context, points, dx, dy);
  context.fillStyle = base;
  context.fill();
  context.filter = "none";
  context.restore();
};

const drawStroke = (
  context: CanvasRenderingContext2D,
  points: Point[],
  width: number,
  color: string,
) => {
  if (points.length < 2) return;
  context.beginPath();
  context.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    context.lineTo(points[i][0], points[i][1]);
  }
  context.strokeStyle = color;
  context.lineWidth = width;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.stroke();
};

const drawDot = (
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
) => {
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fillStyle = color;
  context.fill();
};

const drawTaper = (
  context: CanvasRenderingContext2D,
  a: Point,
  b: Point,
  widthA: number,
  widthB: number,
  color = INK,
) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy) || 1;
  const nx = -dy / length;
  const ny = dx / length;
  const points: Point[] = [
    [a[0] + (nx * widthA) / 2, a[1] + (ny * widthA) / 2],
    [b[0] + (nx * widthB) / 2, b[1] + (ny * widthB) / 2],
    [b[0] - (nx * widthB) / 2, b[1] - (ny * widthB) / 2],
    [a[0] - (nx * widthA) / 2, a[1] - (ny * widthA) / 2],
  ];
  tracePath(context, points);
  context.fillStyle = color;
  context.fill();
  drawDot(context, a[0], a[1], widthA / 2, color);
  drawDot(context, b[0], b[1], widthB / 2, color);
};

const drawLidEye = (
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  unit: number,
  blink: number,
) => {
  if (blink > 0.55) {
    drawStroke(context, [[x - 8.5 * unit, y], [x + 8.5 * unit, y]], 3.8 * unit, INK);
    return;
  }

  context.beginPath();
  context.ellipse(x, y - unit, 7 * unit, 6 * unit, 0, 0, Math.PI);
  context.fillStyle = INK;
  context.fill();
  const lidY = y - unit + blink * 5 * unit;
  drawStroke(context, [[x - 9 * unit, lidY], [x + 9 * unit, lidY]], 3.8 * unit, INK);
};

const drawFace = (
  context: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  headWidth: number,
  expression: CharacterExpression,
  facing: -1 | 0 | 1,
  seed: number,
  frame: number,
  view: CharacterView = "front",
  mouthShape: CharacterMouthShape = "auto",
) => {
  const unit = headWidth / 100;
  const featureCenter = cx + facing * 7 * unit;
  const eyeSpread = expression === "shock" ? 12 : view === "three-quarter" ? 11.5 : 13;
  const eyeY = cy;
  const blinkPhase = (frame + Math.floor(random01(seed, 82) * 17)) % 48;
  const blink = blinkPhase >= 42 ? (blinkPhase === 42 || blinkPhase === 45 ? 0.5 : 1) : 0;
  const lineWidth = 3.8 * unit;

  const eyeSides: Array<-1 | 1> = view === "side" ? [facing === -1 ? -1 : 1] : [-1, 1];
  for (const side of eyeSides) {
    const x = featureCenter + side * eyeSpread * unit;
    if (expression === "shock") {
      context.beginPath();
      context.ellipse(x, eyeY, 11 * unit, 11 * unit, 0, 0, Math.PI * 2);
      context.fillStyle = WHITE;
      context.fill();
      context.strokeStyle = INK;
      context.lineWidth = 2.6 * unit;
      context.stroke();
      drawDot(context, x - side * 1.5 * unit, eyeY + 1.5 * unit, 3 * unit, INK);
    } else if (expression === "nervous") {
      context.beginPath();
      context.ellipse(x, eyeY, 3 * unit, 4.4 * unit, 0, 0, Math.PI * 2);
      context.fillStyle = INK;
      context.fill();
    } else if (expression === "smile" || expression === "grin" || expression === "laugh" || expression === "relief") {
      drawStroke(
        context,
        [[x - 8 * unit, eyeY + 3 * unit], [x, eyeY - 3 * unit], [x + 8 * unit, eyeY + 3 * unit]],
        lineWidth,
        INK,
      );
    } else {
      drawLidEye(context, x, eyeY, unit, blink);
    }

    const innerOffset = expression === "stern" ? 3 : expression === "shock" ? -7 : 0;
    const outerOffset = expression === "stern" ? -2 : expression === "nervous" ? 2 : -1;
    const browY = eyeY - 20 * unit;
    drawTaper(
      context,
      [x - side * 8.5 * unit, browY + innerOffset * unit],
      [x + side * 8.5 * unit, browY + outerOffset * unit],
      5 * unit,
      2.5 * unit,
    );
  }

  const mouthX = cx + facing * 8 * unit;
  const mouthY = cy + 20 * unit;
  const mouthStroke = expression === "stern" ? "frown" : expression;

  if (mouthShape === "closed") {
    drawStroke(context, [[mouthX - 6 * unit, mouthY], [mouthX + 6 * unit, mouthY]], 3.5 * unit, INK);
  } else if (mouthShape !== "auto") {
    context.beginPath();
    const rx = mouthShape === "wide" ? 16 : mouthShape === "round" ? 7 : 10;
    const ry = mouthShape === "wide" ? 6 : mouthShape === "round" ? 10 : 8;
    context.ellipse(mouthX, mouthY, rx * unit, ry * unit, 0, 0, Math.PI * 2);
    context.fillStyle = MOUTH;
    context.fill();
    context.strokeStyle = INK;
    context.lineWidth = 2.8 * unit;
    context.stroke();
    if (mouthShape === "wide") {
      context.fillStyle = WHITE;
      context.fillRect(mouthX - rx * unit * 0.72, mouthY - 4 * unit, rx * unit * 1.44, 3 * unit);
    }
  } else if (mouthStroke === "shock") {
    context.beginPath();
    context.ellipse(mouthX, mouthY + 2 * unit, 9 * unit, 11 * unit, 0, 0, Math.PI * 2);
    context.fillStyle = MOUTH;
    context.fill();
    context.strokeStyle = INK;
    context.lineWidth = 3.2 * unit;
    context.stroke();
  } else if (mouthStroke === "grin" || mouthStroke === "laugh") {
    const rx = mouthStroke === "laugh" ? 16 : 12;
    const ry = mouthStroke === "laugh" ? 11 : 8;
    context.beginPath();
    context.ellipse(mouthX, mouthY, rx * unit, ry * unit, 0, 0, Math.PI * 2);
    context.fillStyle = MOUTH;
    context.fill();
    context.save();
    context.beginPath();
    context.rect(mouthX - rx * unit, mouthY - ry * unit, 2 * rx * unit, 4 * unit);
    context.clip();
    context.fillStyle = WHITE;
    context.fillRect(mouthX - rx * unit, mouthY - ry * unit, 2 * rx * unit, 3 * unit);
    context.restore();
    if (mouthStroke === "laugh") drawDot(context, mouthX + 2 * unit, mouthY + 5 * unit, 3 * unit, "#e86e78");
  } else if (mouthStroke === "nervous" || mouthStroke === "dazed") {
    const wave: Point[] = [];
    for (let i = 0; i <= 12; i++) {
      wave.push([mouthX - 9 * unit + i * 1.5 * unit, mouthY + 1.5 * unit * Math.sin(i * 1.3)]);
    }
    drawStroke(context, wave, 3 * unit, INK);
  } else if (mouthStroke === "smile" || mouthStroke === "relief") {
    context.beginPath();
    context.ellipse(mouthX, mouthY - 3 * unit, 8 * unit, 4.5 * unit, 0, 0.1 * Math.PI, 0.9 * Math.PI);
    context.strokeStyle = INK;
    context.lineWidth = 4 * unit;
    context.stroke();
  } else if (mouthStroke === "frown") {
    context.beginPath();
    context.ellipse(mouthX, mouthY + 4 * unit, 6.5 * unit, 3.5 * unit, 0, Math.PI, Math.PI * 2);
    context.strokeStyle = INK;
    context.lineWidth = 4 * unit;
    context.stroke();
  } else {
    drawStroke(context, [[mouthX - 5.5 * unit, mouthY], [mouthX + 5.5 * unit, mouthY - 0.8 * unit]], 4 * unit, INK);
  }

  if (expression === "nervous") {
    drawDot(context, cx + 40 * unit * (facing || 1), cy - 22 * unit, 3 * unit, "#9fd4ff");
  }
};

const drawHand = (
  context: CanvasRenderingContext2D,
  hand: Point,
  elbow: Point,
  width: number,
  pose: CharacterHandPose,
) => {
  const direction = Math.sign(hand[0] - elbow[0]) || 1;
  if (pose === "open") {
    drawDot(context, hand[0], hand[1], width * 0.82, INK);
    for (let finger = -1; finger <= 1; finger++) {
      drawStroke(context, [
        [hand[0] + finger * width * 0.42, hand[1] - width * 0.2],
        [hand[0] + finger * width * 0.72, hand[1] - width * (1.15 - Math.abs(finger) * 0.15)],
      ], width * 0.32, INK);
    }
  } else if (pose === "point") {
    drawDot(context, hand[0], hand[1], width * 0.68, INK);
    drawStroke(context, [
      [hand[0], hand[1]],
      [hand[0] + direction * width * 2.1, hand[1] - width * 0.68],
    ], width * 0.52, INK);
  } else {
    drawDot(context, hand[0], hand[1], pose === "fist" ? width * 1.2 : width * 1.05, INK);
  }
};

const drawArm = (
  context: CanvasRenderingContext2D,
  shoulder: Point,
  elbow: Point,
  hand: Point,
  width: number,
  color: string,
  handPose: CharacterHandPose = "dot",
) => {
  context.beginPath();
  context.moveTo(shoulder[0], shoulder[1]);
  context.quadraticCurveTo(elbow[0], elbow[1], hand[0], hand[1]);
  context.strokeStyle = color;
  context.lineWidth = width;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.stroke();
  drawHand(context, hand, elbow, width, handPose);
};

const drawHair = (
  context: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  a: number,
  b: number,
  style: CharacterHairStyle,
  color: string,
  facing: -1 | 0 | 1,
) => {
  if (style === "none") return;
  context.save();
  context.fillStyle = color;
  context.strokeStyle = INK;
  context.lineWidth = 3.2;
  context.lineJoin = "round";
  context.lineCap = "round";

  if (style === "curly") {
    const curls = [-0.72, -0.46, -0.18, 0.12, 0.42, 0.7];
    for (let i = 0; i < curls.length; i++) {
      const x = cx + curls[i] * a;
      const y = cy - b * (0.69 + (i % 2) * 0.1);
      context.beginPath();
      context.arc(x, y, a * 0.2, Math.PI, Math.PI * 2);
      context.lineTo(x + a * 0.2, y + a * 0.08);
      context.arc(x, y, a * 0.2, 0, Math.PI, true);
      context.closePath();
      context.fill();
      context.stroke();
    }
  } else if (style === "cap") {
    context.beginPath();
    context.moveTo(cx - a * 0.86, cy - b * 0.38);
    context.quadraticCurveTo(cx - a * 0.72, cy - b * 1.15, cx + a * 0.18, cy - b * 0.96);
    context.quadraticCurveTo(cx + a * 0.83, cy - b * 0.82, cx + a * 0.88, cy - b * 0.36);
    context.quadraticCurveTo(cx + a * 0.2, cy - b * 0.5, cx - a * 0.86, cy - b * 0.38);
    context.fill();
    context.stroke();
    context.beginPath();
    context.moveTo(cx - a * 0.18, cy - b * 0.5);
    context.quadraticCurveTo(cx + a * 0.62, cy - b * 0.49, cx + a * 1.06, cy - b * 0.28);
    context.stroke();
  } else {
    context.beginPath();
    context.moveTo(cx - a * 0.96, cy - b * 0.24);
    context.quadraticCurveTo(cx - a * 0.86, cy - b * 1.06, cx - a * 0.16, cy - b * 0.98);
    context.quadraticCurveTo(cx + a * 0.58, cy - b * 1.12, cx + a * 0.94, cy - b * 0.34);
    if (style === "messy") {
      context.lineTo(cx + a * 0.58, cy - b * 0.47);
      context.lineTo(cx + a * 0.37, cy - b * 0.69);
      context.lineTo(cx + a * 0.06, cy - b * 0.48);
      context.lineTo(cx - a * 0.16, cy - b * 0.72);
      context.lineTo(cx - a * 0.42, cy - b * 0.48);
    } else if (style === "side-part") {
      context.quadraticCurveTo(cx + a * 0.08, cy - b * 0.5, cx - a * 0.28, cy - b * 0.64);
      context.quadraticCurveTo(cx - a * 0.52, cy - b * 0.55, cx - a * 0.96, cy - b * 0.24);
    } else {
      context.quadraticCurveTo(cx + a * 0.34, cy - b * 0.55, cx - a * 0.22, cy - b * 0.61);
      context.quadraticCurveTo(cx - a * 0.62, cy - b * 0.53, cx - a * 0.96, cy - b * 0.24);
    }
    context.closePath();
    context.fill();
    context.stroke();

    if (style === "long") {
      const side = facing === 0 ? 1 : facing;
      context.beginPath();
      context.moveTo(cx + side * a * 0.78, cy - b * 0.48);
      context.quadraticCurveTo(cx + side * a * 1.02, cy + b * 0.05, cx + side * a * 0.72, cy + b * 0.54);
      context.stroke();
    } else if (style === "side-part") {
      context.beginPath();
      context.moveTo(cx + a * 0.08, cy - b * 0.94);
      context.quadraticCurveTo(cx + a * 0.34, cy - b * 0.72, cx + a * 0.52, cy - b * 0.5);
      context.stroke();
    }
  }
  context.restore();
};

const drawFacialHair = (
  context: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  headWidth: number,
  style: CharacterFacialHair,
  color: string,
) => {
  if (style === "none") return;
  const unit = headWidth / 100;
  context.save();
  context.fillStyle = color;
  context.strokeStyle = INK;
  context.lineWidth = 2.2 * unit;
  if (style === "mustache") {
    context.beginPath();
    context.moveTo(cx, cy + 27 * unit);
    context.bezierCurveTo(cx - 8 * unit, cy + 20 * unit, cx - 22 * unit, cy + 24 * unit, cx - 22 * unit, cy + 31 * unit);
    context.bezierCurveTo(cx - 15 * unit, cy + 39 * unit, cx - 6 * unit, cy + 35 * unit, cx, cy + 31 * unit);
    context.bezierCurveTo(cx + 6 * unit, cy + 35 * unit, cx + 15 * unit, cy + 39 * unit, cx + 22 * unit, cy + 31 * unit);
    context.bezierCurveTo(cx + 22 * unit, cy + 24 * unit, cx + 8 * unit, cy + 20 * unit, cx, cy + 27 * unit);
    context.fill();
    context.stroke();
  } else if (style === "beard") {
    context.beginPath();
    context.moveTo(cx - 0.47 * headWidth, cy + 0.46 * headWidth);
    context.quadraticCurveTo(cx - 0.42 * headWidth, cy + 0.72 * headWidth, cx, cy + 0.78 * headWidth);
    context.quadraticCurveTo(cx + 0.42 * headWidth, cy + 0.72 * headWidth, cx + 0.47 * headWidth, cy + 0.46 * headWidth);
    context.quadraticCurveTo(cx + 0.22 * headWidth, cy + 0.59 * headWidth, cx, cy + 0.55 * headWidth);
    context.quadraticCurveTo(cx - 0.22 * headWidth, cy + 0.59 * headWidth, cx - 0.47 * headWidth, cy + 0.46 * headWidth);
    context.closePath();
    context.fill();
    context.stroke();
  } else {
    for (let row = 0; row < 3; row++) {
      for (let col = -4; col <= 4; col++) {
        if ((row + col) % 2 === 0) {
          drawDot(context, cx + col * 5.4 * unit, cy + (30 + row * 8) * unit, 1.35 * unit, color);
        }
      }
    }
  }
  context.restore();
};

const drawGlasses = (
  context: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  headWidth: number,
  style: CharacterGlasses,
  view: CharacterView,
  facing: -1 | 0 | 1,
) => {
  if (style === "none") return;
  const unit = headWidth / 100;
  const spread = view === "three-quarter" ? 11.5 : 13;
  const sides: Array<-1 | 1> = view === "side" ? [facing === -1 ? -1 : 1] : [-1, 1];
  context.save();
  context.strokeStyle = INK;
  context.lineWidth = 3.2 * unit;
  context.fillStyle = "rgba(255,255,255,0.05)";
  for (const side of sides) {
    const x = cx + facing * 7 * unit + side * spread * unit;
    context.beginPath();
    if (style === "round") {
      context.ellipse(x, cy, 9.3 * unit, 8.2 * unit, 0, 0, Math.PI * 2);
    } else {
      context.roundRect(x - 10 * unit, cy - 7.8 * unit, 20 * unit, 15.6 * unit, 3 * unit);
    }
    context.fill();
    context.stroke();
  }
  if (view !== "side") {
    context.beginPath();
    context.moveTo(cx + facing * 7 * unit - 3.5 * unit, cy);
    context.lineTo(cx + facing * 7 * unit + 3.5 * unit, cy);
    context.stroke();
  }
  context.restore();
};

const drawOutfitDetails = (
  context: CanvasRenderingContext2D,
  cx: number,
  chin: number,
  headHeight: number,
  torsoRadius: number,
  unit: number,
  outfit: CharacterOutfit,
  accent: string,
  jacket: string,
) => {
  const left = cx - torsoRadius * 0.62;
  const right = cx + torsoRadius * 0.62;
  const top = chin + headHeight * 0.1;
  context.save();
  context.strokeStyle = mixColor(accent, INK, 0.28);
  context.fillStyle = accent;
  context.lineWidth = 2.2 * unit;
  if (outfit === "suit" || outfit === "lab-coat") {
    context.beginPath();
    context.moveTo(cx - 4 * unit, top);
    context.lineTo(cx - 0.2 * torsoRadius, top + 0.48 * headHeight);
    context.lineTo(left + 4 * unit, top + 1.1 * headHeight);
    context.lineTo(left + 0.08 * torsoRadius, top + 0.12 * headHeight);
    context.closePath();
    context.fill();
    context.stroke();
    context.beginPath();
    context.moveTo(cx + 4 * unit, top);
    context.lineTo(cx + 0.2 * torsoRadius, top + 0.48 * headHeight);
    context.lineTo(right - 4 * unit, top + 1.1 * headHeight);
    context.lineTo(right - 0.08 * torsoRadius, top + 0.12 * headHeight);
    context.closePath();
    context.fill();
    context.stroke();
    if (outfit === "suit") {
      context.fillStyle = mixColor(accent, jacket, 0.18);
      context.beginPath();
      context.moveTo(cx - 5 * unit, top + 0.12 * headHeight);
      context.lineTo(cx + 5 * unit, top + 0.12 * headHeight);
      context.lineTo(cx + 2 * unit, top + 0.82 * headHeight);
      context.lineTo(cx, top + 1.04 * headHeight);
      context.lineTo(cx - 2 * unit, top + 0.82 * headHeight);
      context.closePath();
      context.fill();
    }
  } else if (outfit === "hoodie") {
    context.beginPath();
    context.moveTo(cx - 0.25 * torsoRadius, top + 0.06 * headHeight);
    context.quadraticCurveTo(cx, top - 0.2 * headHeight, cx + 0.25 * torsoRadius, top + 0.06 * headHeight);
    context.stroke();
    for (const side of [-1, 1]) {
      drawStroke(context, [[cx + side * 7 * unit, top + 0.12 * headHeight], [cx + side * 10 * unit, top + 0.54 * headHeight]], 2.2 * unit, accent);
    }
    context.beginPath();
    context.moveTo(cx - 0.38 * torsoRadius, top + 0.82 * headHeight);
    context.lineTo(cx + 0.38 * torsoRadius, top + 0.82 * headHeight);
    context.stroke();
  } else if (outfit === "uniform") {
    drawStroke(context, [[left, top + 0.13 * headHeight], [left + 0.22 * torsoRadius, top + 0.31 * headHeight]], 4 * unit, accent);
    drawStroke(context, [[right, top + 0.13 * headHeight], [right - 0.22 * torsoRadius, top + 0.31 * headHeight]], 4 * unit, accent);
    context.strokeRect(cx + 0.28 * torsoRadius, top + 0.35 * headHeight, 0.2 * torsoRadius, 0.2 * headHeight);
  }
  context.restore();
};

export const drawStickman = (
  canvas: HTMLCanvasElement,
  options: StickmanPaintOptions,
) => {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas context is unavailable");

  const seed = options.seed ?? 1;
  const build = BUILDS[options.build ?? "adult"];
  const action = options.action ?? "idle";
  const expression = options.expression ?? "neutral";
  const facing = options.facing ?? 1;
  const skin = options.skinColor ?? "#ffe2c2";
  const jacket = options.jacketColor ?? "#f2eee6";
  const pants = options.pantsColor ?? "#3d4440";
  const accent = options.accentColor ?? "#d9ad42";
  const hair = options.hairColor ?? "#4b342f";
  const hairStyle = options.hairStyle ?? (options.hairColor ? "short" : "none");
  const facialHair = options.facialHair ?? "none";
  const glasses = options.glasses ?? "none";
  const outfit = options.outfit ?? "basic";
  const view = options.view ?? "front";
  const pose = options.pose ?? "neutral";
  const light = options.lightAngle ?? (-3 * Math.PI) / 4;

  context.clearRect(0, 0, W, H);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.lineCap = "round";
  context.lineJoin = "round";
  context.save();
  if (options.view === "side") {
    context.translate(300, 0);
    context.scale(0.68, 1);
    context.translate(-300, 0);
  } else if (options.view === "three-quarter") {
    context.translate(300, 0);
    context.scale(0.88, 1);
    context.translate(-300, 0);
  }

  const head = {
    a: build.headA,
    b: build.headA * (0.94 + 0.08 * (random01(seed, 1) - 0.5)),
    nTop: 1.75 + 0.3 * (random01(seed, 2) - 0.5),
    nBot: 2.3 + 0.3 * (random01(seed, 3) - 0.5),
    egg: -0.12 + 0.06 * (random01(seed, 4) - 0.5),
    asym: (0.06 + 0.04 * random01(seed, 5)) * (facing || (random01(seed, 6) < 0.5 ? -1 : 1)),
    noise: 0.008,
    seed,
  };

  const headWidth = 2 * head.a;
  const headHeight = 2 * head.b;
  const unit = headWidth / 100;
  const sole = 975;
  const isMoving = action === "walk" || action === "run";
  const stepFrames = action === "run" ? 7 : 11;
  const gait = isMoving ? (options.frame / (stepFrames * 2)) * Math.PI * 2 : 0;
  const bobAmount = action === "run" ? 0.085 : 0.05;
  const bob = isMoving ? bobAmount * headHeight * (0.5 - 0.5 * Math.cos(gait * 2)) : 0;
  const torsoBottom = action === "sit"
    ? sole - 0.92 * headHeight
    : sole - build.legs * headHeight + bob;
  const chin = torsoBottom - build.torso * headHeight;
  const headCenterY = chin - head.b;
  const thickAngle = Math.atan2(-Math.sin(light) + 0.8, -Math.cos(light));
  const outlineWidth = 5 * unit;
  const legColor = mixColor(pants, INK, 0.55);
  const armColor = mixColor(jacket, INK, 0.5);
  const torsoCenterX = 300 + 3 * unit * facing;
  const torsoRadius = (build.torsoWidth / 2) * headWidth / 1.06;
  const torsoVerticalRadius = 0.5 * (torsoBottom - (chin - 0.25 * headHeight));
  const torsoCenterY = torsoBottom - torsoVerticalRadius;

  // Legs are single tapered-ink strokes, not thick tubes or boots.
  for (const side of [-1, 1] as const) {
    const baseX = 300 + side * 22 * unit;
    const hipX = 300 + side * 15 * unit;
    const hipY = torsoBottom - 0.12 * headHeight;
    if (action === "sit") {
      const kneeX = hipX + side * 0.26 * headWidth;
      const kneeY = sole - 0.34 * headHeight;
      const footX = kneeX + side * 0.13 * headWidth;
      const footY = sole - 4 * unit;
      drawStroke(context, [[hipX, hipY], [kneeX, kneeY], [footX, footY]], 5.8 * unit, legColor);
      drawStroke(context, [[footX, footY], [footX + side * 15 * unit, footY + 0.5 * unit]], 7.5 * unit, INK);
    } else {
      const phase = (gait / (Math.PI * 2) + (side === 1 ? 0.5 : 0) + 1) % 1;
      const swing = isMoving && phase >= 0.58;
      const swingProgress = swing ? (phase - 0.58) / 0.42 : 0;
      const footX = isMoving && swing
        ? baseX + facing * (swingProgress - 0.5) * (action === "run" ? 0.42 : 0.28) * headWidth
        : baseX;
      const lift = swing ? Math.sin(swingProgress * Math.PI) * (action === "run" ? 0.22 : 0.15) * headHeight : 0;
      const footY = sole - 4 * unit - lift;
      const kneeX = (hipX + footX) / 2 + side * 1.5 * unit;
      const kneeY = (hipY + footY) / 2;
      drawStroke(context, [[hipX, hipY], [kneeX, kneeY], [footX, footY]], 5.8 * unit, legColor);
      drawStroke(context, [[footX, footY], [footX + side * 16 * unit, footY + 0.5 * unit]], 7.5 * unit, INK);
    }
  }

  context.save();
  const bodyLean =
    action === "run"
      ? (8 + 3 * Math.sin(gait)) * (Math.PI / 180)
      : action === "walk"
        ? (2.5 + 3 * Math.sin(gait)) * (Math.PI / 180)
        : action === "react"
        ? -4 * (Math.PI / 180)
        : 0;
  context.translate(300, torsoBottom);
  context.rotate(bodyLean);
  context.translate(-300, -torsoBottom);

  // Back arms sit behind the bean torso.
  for (const side of [-1, 1] as const) {
    const shoulder: Point = [
      torsoCenterX + side * 0.85 * torsoRadius,
      chin + 0.12 * headHeight,
    ];
    const swing = isMoving ? Math.sin(gait + (side === 1 ? Math.PI : 0)) * (action === "run" ? 22 : 14) * unit : 0;
    const elbow: Point = [
      torsoCenterX + side * (1.12 * torsoRadius + 4 * unit),
      chin + 0.48 * headHeight,
    ];
    const hand: Point = [
      elbow[0] + side * 3 * unit + swing,
      chin + 0.92 * headHeight - Math.abs(swing) * 0.5,
    ];

    if (action !== "point" && action !== "react" && pose === "neutral") {
      drawArm(context, shoulder, elbow, hand, 5.2 * unit, armColor, options.handPose ?? "dot");
    }
  }

  // Bean-shaped torso, widest low and fully rounded at the bottom.
  const torsoPoints = createBlobPoints(torsoCenterX, torsoCenterY, {
    a: torsoRadius,
    b: torsoVerticalRadius,
    nTop: 2.2,
    nBot: 2.6,
    egg: 0.12,
    asym: 0.04 * facing,
    noise: 0.006,
    seed: seed + 7,
  });
  drawShadedShape(
    context,
    torsoPoints,
    jacket,
    multiplyColor(jacket, SH_CLOTH),
    light,
    torsoRadius,
    0.55,
    0.18,
  );

  // Clothing detail is a separate layer, so one body silhouette supports several wardrobes.
  drawOutfitDetails(context, torsoCenterX, chin, headHeight, torsoRadius, unit, outfit, accent, jacket);
  if (outfit === "basic" || outfit === "uniform") {
    for (let i = 0; i < 4; i++) {
      drawDot(context, torsoCenterX + 2 * unit * facing, chin + 0.12 * headHeight + i * 0.2 * headHeight, 2.2 * unit, accent);
    }
    drawStroke(context, [[torsoCenterX - 0.55 * torsoRadius, chin + 0.1 * headHeight], [torsoCenterX + 0.55 * torsoRadius, chin + 0.1 * headHeight]], 1.8 * unit, mixColor(accent, jacket, 0.18));
  }
  drawInkRing(context, torsoPoints, outlineWidth, thickAngle);

  // Foreground gesture library. All joint positions are evaluated from the current frame.
  if (action === "point" || pose === "presenting") {
    const side = facing || 1;
    drawArm(context,
      [torsoCenterX + side * 0.85 * torsoRadius, chin + 0.12 * headHeight],
      [torsoCenterX + side * 1.35 * torsoRadius, chin - 0.12 * headHeight],
      [torsoCenterX + side * 1.9 * torsoRadius, chin - 0.58 * headHeight],
      5.2 * unit, armColor, options.handPose ?? "dot");
  } else if (action === "react") {
    for (const side of [-1, 1] as const) {
      drawArm(context,
        [torsoCenterX + side * 0.85 * torsoRadius, chin + 0.12 * headHeight],
        [torsoCenterX + side * 1.18 * torsoRadius, chin - 0.15 * headHeight],
        [torsoCenterX + side * 1.4 * torsoRadius, chin - 0.58 * headHeight],
        5.2 * unit, armColor, options.handPose ?? "dot");
    }
  } else if (pose === "arms-crossed") {
    drawStroke(context, [[torsoCenterX - 0.75 * torsoRadius, chin + 0.28 * headHeight], [torsoCenterX + 0.68 * torsoRadius, chin + 0.62 * headHeight]], 6 * unit, armColor);
    drawStroke(context, [[torsoCenterX + 0.75 * torsoRadius, chin + 0.28 * headHeight], [torsoCenterX - 0.68 * torsoRadius, chin + 0.72 * headHeight]], 6 * unit, armColor);
    drawDot(context, torsoCenterX - 0.68 * torsoRadius, chin + 0.72 * headHeight, 5.5 * unit, INK);
    drawDot(context, torsoCenterX + 0.68 * torsoRadius, chin + 0.62 * headHeight, 5.5 * unit, INK);
  } else if (pose === "hands-on-hips") {
    for (const side of [-1, 1] as const) {
      drawArm(context,
        [torsoCenterX + side * 0.85 * torsoRadius, chin + 0.12 * headHeight],
        [torsoCenterX + side * 1.18 * torsoRadius, chin + 0.42 * headHeight],
        [torsoCenterX + side * 0.7 * torsoRadius, chin + 0.78 * headHeight],
        5.2 * unit, armColor, options.handPose ?? "dot");
    }
  } else if (pose === "thinking") {
    drawArm(context,
      [torsoCenterX + 0.78 * torsoRadius, chin + 0.12 * headHeight],
      [torsoCenterX + 1.05 * torsoRadius, chin + 0.18 * headHeight],
      [300 + 0.28 * headWidth, headCenterY + 0.28 * headHeight],
      5.2 * unit, armColor);
  }

  // Head is tilted a few degrees per character; face details turn with the skull.
  const headTilt = (random01(seed, 7) - 0.5) * (8 * Math.PI / 180);
  const headPoints = createBlobPoints(300, headCenterY, head);
  context.save();
  context.translate(300, headCenterY);
  context.rotate(headTilt);
  context.translate(-300, -headCenterY);
  drawShadedShape(
    context,
    headPoints,
    skin,
    multiplyColor(skin, skin.toLowerCase() === "#fffdfb" ? SH_WHITE : SH_SKIN),
    light - headTilt,
    head.a,
    0.3,
    0.09,
  );
  drawInkRing(context, headPoints, outlineWidth, thickAngle - headTilt);

  drawHair(context, 300, headCenterY, head.a, head.b, hairStyle, hair, facing);
  drawFace(context, 300, headCenterY, headWidth, expression, facing, seed, options.frame, view, options.mouthShape ?? "auto");
  drawFacialHair(context, 300 + facing * 5 * unit, headCenterY, headWidth, facialHair, hair);
  drawGlasses(context, 300, headCenterY, headWidth, glasses, view, facing);
  context.restore();
  context.restore();
  context.restore();
};
