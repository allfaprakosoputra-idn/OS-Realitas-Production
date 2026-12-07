export type CharacterBuild = "adult" | "stout" | "kid";
export type CharacterAction = "idle" | "walk" | "point" | "react";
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
) => {
  const unit = headWidth / 100;
  const featureCenter = cx + facing * 7 * unit;
  const eyeSpread = expression === "shock" ? 12 : 13;
  const eyeY = cy;
  const blinkPhase = (frame + Math.floor(random01(seed, 82) * 17)) % 48;
  const blink = blinkPhase >= 42 ? (blinkPhase === 42 || blinkPhase === 45 ? 0.5 : 1) : 0;
  const lineWidth = 3.8 * unit;

  for (const side of [-1, 1] as const) {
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

  if (mouthStroke === "shock") {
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

const drawArm = (
  context: CanvasRenderingContext2D,
  shoulder: Point,
  elbow: Point,
  hand: Point,
  width: number,
  color: string,
) => {
  context.beginPath();
  context.moveTo(shoulder[0], shoulder[1]);
  context.quadraticCurveTo(elbow[0], elbow[1], hand[0], hand[1]);
  context.strokeStyle = color;
  context.lineWidth = width;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.stroke();
  drawDot(context, hand[0], hand[1], width * 1.05, INK);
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
  const hair = options.hairColor;
  const light = options.lightAngle ?? (-3 * Math.PI) / 4;

  context.clearRect(0, 0, W, H);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.lineCap = "round";
  context.lineJoin = "round";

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
  const stepFrames = 11;
  const gait = action === "walk" ? (options.frame / (stepFrames * 2)) * Math.PI * 2 : 0;
  const bob = action === "walk" ? 0.05 * headHeight * (0.5 - 0.5 * Math.cos(gait * 2)) : 0;
  const torsoBottom = sole - build.legs * headHeight + bob;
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
    const phase = (gait / (Math.PI * 2) + (side === 1 ? 0.5 : 0) + 1) % 1;
    const swing = action === "walk" && phase >= 0.58;
    const swingProgress = swing ? (phase - 0.58) / 0.42 : 0;
    const baseX = 300 + side * 22 * unit;
    const footX =
      action === "walk" && swing
        ? baseX + facing * (swingProgress - 0.5) * 0.28 * headWidth
        : baseX;
    const lift = swing ? Math.sin(swingProgress * Math.PI) * 0.15 * headHeight : 0;
    const footY = sole - 4 * unit - lift;
    const hipX = 300 + side * 15 * unit;
    const hipY = torsoBottom - 0.12 * headHeight;
    const kneeX = (hipX + footX) / 2 + side * 1.5 * unit;
    const kneeY = (hipY + footY) / 2;
    drawStroke(context, [[hipX, hipY], [kneeX, kneeY], [footX, footY]], 5.8 * unit, legColor);
    drawStroke(
      context,
      [[footX, footY], [footX + side * 16 * unit, footY + 0.5 * unit]],
      7.5 * unit,
      INK,
    );
  }

  context.save();
  const bodyLean =
    action === "walk"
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
    const swing = action === "walk" ? Math.sin(gait + (side === 1 ? Math.PI : 0)) * 14 * unit : 0;
    const elbow: Point = [
      torsoCenterX + side * (1.12 * torsoRadius + 4 * unit),
      chin + 0.48 * headHeight,
    ];
    const hand: Point = [
      elbow[0] + side * 3 * unit + swing,
      chin + 0.92 * headHeight - Math.abs(swing) * 0.5,
    ];

    if (action !== "point" && action !== "react") {
      drawArm(context, shoulder, elbow, hand, 5.2 * unit, armColor);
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

  // Clothing stays simple: four buttons and one narrow accent detail.
  for (let i = 0; i < 4; i++) {
    drawDot(
      context,
      torsoCenterX + 2 * unit * facing,
      chin + 0.12 * headHeight + i * 0.2 * headHeight,
      2.2 * unit,
      accent,
    );
  }
  drawStroke(
    context,
    [
      [torsoCenterX - 0.55 * torsoRadius, chin + 0.1 * headHeight],
      [torsoCenterX + 0.55 * torsoRadius, chin + 0.1 * headHeight],
    ],
    1.8 * unit,
    mixColor(accent, jacket, 0.18),
  );
  drawInkRing(context, torsoPoints, outlineWidth, thickAngle);

  // Point/reaction gestures are foreground arms, drawn after the torso.
  if (action === "point") {
    const side = facing || 1;
    drawArm(
      context,
      [torsoCenterX + side * 0.85 * torsoRadius, chin + 0.12 * headHeight],
      [torsoCenterX + side * 1.35 * torsoRadius, chin - 0.12 * headHeight],
      [torsoCenterX + side * 1.9 * torsoRadius, chin - 0.58 * headHeight],
      5.2 * unit,
      armColor,
    );
  } else if (action === "react") {
    for (const side of [-1, 1] as const) {
      drawArm(
        context,
        [torsoCenterX + side * 0.85 * torsoRadius, chin + 0.12 * headHeight],
        [torsoCenterX + side * 1.18 * torsoRadius, chin - 0.15 * headHeight],
        [torsoCenterX + side * 1.4 * torsoRadius, chin - 0.58 * headHeight],
        5.2 * unit,
        armColor,
      );
    }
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

  if (hair) {
    const hairPoints = headPoints.filter((point) => point[1] < headCenterY - head.b * 0.35);
    if (hairPoints.length > 3) {
      tracePath(context, hairPoints);
      context.closePath();
      context.fillStyle = hair;
      context.fill();
      drawStroke(
        context,
        [
          [300 - 0.42 * head.a, headCenterY - 0.6 * head.b],
          [300 - 0.15 * head.a, headCenterY - 0.95 * head.b],
          [300 + 0.08 * head.a, headCenterY - 0.82 * head.b],
          [300 + 0.34 * head.a, headCenterY - 0.9 * head.b],
        ],
        4 * unit,
        INK,
      );
    }
  }

  drawFace(context, 300, headCenterY, headWidth, expression, facing, seed, options.frame);
  context.restore();
  context.restore();
};
