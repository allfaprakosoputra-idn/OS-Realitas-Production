export type WesternRole = "cowboy" | "sheriff" | "bartender" | "townsfolk";
export type WesternAction = "idle" | "walk" | "tip-hat" | "offer";
export type WesternExpression = "deadpan" | "friendly" | "angry" | "surprised";
export type WesternHat = "cowboy" | "bowler" | "none";

export type WesternCharacterOptions = {
  frame: number;
  role?: WesternRole;
  action?: WesternAction;
  expression?: WesternExpression;
  hat?: WesternHat;
  moustache?: boolean;
  holster?: boolean;
  seed?: number;
};

type Point = [number, number];
const W = 600;
const H = 1000;
const INK = "#241b28";
const SKIN = "#f1f0f4";

const strokePath = (
  ctx: CanvasRenderingContext2D,
  points: Point[],
  color = INK,
  width = 8,
) => {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
};

const fillPath = (
  ctx: CanvasRenderingContext2D,
  points: Point[],
  fill: string,
  outline = INK,
  width = 9,
) => {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
  }
};

const roundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number,
  fill: string, outline = INK, lineWidth = 7,
) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
};

const drawHat = (ctx: CanvasRenderingContext2D, hat: WesternHat, frame: number, action: WesternAction) => {
  if (hat === "none") return;
  const tip = action === "tip-hat" ? Math.sin(frame * 0.16) * 0.035 : 0;
  ctx.save();
  ctx.translate(300, 285);
  ctx.rotate(tip);
  ctx.translate(-300, -285);

  if (hat === "cowboy") {
    // Broad, unmistakable western brim.
    fillPath(ctx, [
      [84, 302], [164, 291], [220, 282], [300, 288], [378, 282],
      [438, 291], [520, 302], [472, 320], [390, 315], [300, 310],
      [210, 315], [130, 320],
    ], "#f4e3b8", INK, 9);
    // Crown.
    ctx.beginPath();
    ctx.moveTo(221, 294);
    ctx.quadraticCurveTo(219, 254, 230, 215);
    ctx.quadraticCurveTo(235, 183, 264, 184);
    ctx.quadraticCurveTo(300, 204, 336, 184);
    ctx.quadraticCurveTo(365, 183, 373, 215);
    ctx.quadraticCurveTo(383, 253, 379, 294);
    ctx.quadraticCurveTo(333, 307, 300, 301);
    ctx.quadraticCurveTo(260, 307, 221, 294);
    ctx.closePath();
    const crown = ctx.createLinearGradient(225, 190, 376, 300);
    crown.addColorStop(0, "#fff2c9");
    crown.addColorStop(0.5, "#e8d39a");
    crown.addColorStop(1, "#c5a66b");
    ctx.fillStyle = crown;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.stroke();
    strokePath(ctx, [[238, 280], [362, 280]], "#684b35", 13);
    strokePath(ctx, [[247, 205], [278, 218], [313, 220], [349, 204]], "#fff6d8", 7);
  } else {
    ctx.beginPath();
    ctx.ellipse(300, 275, 132, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#41302c";
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 9;
    ctx.stroke();
    roundedRect(ctx, 242, 218, 116, 62, 22, "#40302e", INK, 9);
    roundedRect(ctx, 244, 264, 112, 14, 5, "#b58a54", INK, 5);
  }
  ctx.restore();
};

const drawMoustache = (ctx: CanvasRenderingContext2D) => {
  ctx.save();
  ctx.fillStyle = "#34272a";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(300, 399);
  ctx.bezierCurveTo(282, 384, 253, 390, 247, 414);
  ctx.bezierCurveTo(260, 432, 284, 427, 300, 414);
  ctx.bezierCurveTo(316, 427, 340, 432, 353, 414);
  ctx.bezierCurveTo(347, 390, 318, 384, 300, 399);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Hair grooves make it read as a moustache rather than a flat oval.
  strokePath(ctx, [[292, 398], [288, 414]], "#79605b", 3);
  strokePath(ctx, [[300, 397], [300, 415]], "#8c7168", 3);
  strokePath(ctx, [[308, 398], [312, 414]], "#79605b", 3);
  ctx.restore();
};

const drawFace = (ctx: CanvasRenderingContext2D, expression: WesternExpression, frame: number) => {
  const blink = frame % 103 > 98;
  const eyeY = 353;
  for (const x of [258, 342]) {
    if (expression === "surprised") {
      ctx.beginPath();
      ctx.ellipse(x, eyeY, 10, 13, 0, 0, Math.PI * 2);
      ctx.fillStyle = INK;
      ctx.fill();
    } else {
      strokePath(ctx, [[x - 16, eyeY - 10], [x, eyeY - 14], [x + 16, eyeY - 10]], INK, 7);
      ctx.beginPath();
      ctx.ellipse(x, eyeY + 2, 13, blink ? 1.8 : 7.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = INK;
      ctx.fill();
    }
  }
  if (expression === "angry") {
    strokePath(ctx, [[238, 329], [270, 340]], INK, 8);
    strokePath(ctx, [[330, 340], [362, 329]], INK, 8);
  } else if (expression === "surprised") {
    strokePath(ctx, [[242, 325], [270, 318]], INK, 7);
    strokePath(ctx, [[330, 318], [358, 325]], INK, 7);
  } else {
    strokePath(ctx, [[240, 335], [271, 340]], INK, 7);
    strokePath(ctx, [[329, 340], [360, 335]], INK, 7);
  }

  if (expression === "surprised") {
    ctx.beginPath();
    ctx.ellipse(300, 439, 10, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#4b2028";
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.stroke();
  } else if (expression === "friendly") {
    strokePath(ctx, [[281, 439], [300, 446], [319, 439]], "#4b2028", 6);
  } else {
    strokePath(ctx, [[279, 440], [300, 438], [321, 440]], "#4b2028", 6);
  }
};

const drawBody = (
  ctx: CanvasRenderingContext2D,
  frame: number,
  action: WesternAction,
  role: WesternRole,
  holster: boolean,
) => {
  const gait = action === "walk" ? Math.sin(frame * 0.28) : 0;
  const bounce = action === "walk" ? Math.abs(Math.sin(frame * 0.28)) * 4 : Math.sin(frame * 0.08) * 1.8;
  const jacket = role === "sheriff" ? "#7d5945" : role === "bartender" ? "#4d3834" : "#a97850";
  const shirt = role === "sheriff" ? "#3f8277" : role === "bartender" ? "#e9dfc9" : "#31b89e";
  const jacketShadow = role === "bartender" ? "#30272a" : "#694733";

  ctx.save();
  ctx.translate(0, bounce);

  // Neck is mostly hidden by the big head.
  roundedRect(ctx, 277, 454, 46, 53, 12, "#e8d6c7", INK, 7);

  // Long arms first, behind the jacket.
  const leftSwing = action === "walk" ? gait * 18 : 0;
  const rightSwing = action === "walk" ? -gait * 18 : 0;
  if (action === "tip-hat") {
    strokePath(ctx, [[222, 497], [190, 530], [219, 575], [246, 550]], jacketShadow, 28);
    strokePath(ctx, [[222, 497], [190, 530], [219, 575], [246, 550]], INK, 8);
    strokePath(ctx, [[376, 500], [397, 575], [380, 644]], jacketShadow, 28);
    strokePath(ctx, [[376, 500], [397, 575], [380, 644]], INK, 8);
  } else {
    strokePath(ctx, [[224, 500], [203, 575 + leftSwing], [213, 640]], jacketShadow, 30);
    strokePath(ctx, [[224, 500], [203, 575 + leftSwing], [213, 640]], INK, 8);
    if (action === "walk") {
      strokePath(ctx, [[376, 500], [397, 575 + rightSwing], [380, 644]], jacketShadow, 28);
      strokePath(ctx, [[376, 500], [397, 575 + rightSwing], [380, 644]], INK, 8);
    } else if (action === "offer") {
      strokePath(ctx, [[376, 500], [420, 542], [453, 545]], jacketShadow, 25);
      strokePath(ctx, [[376, 500], [420, 542], [453, 545]], INK, 7);
    } else {
      // Relaxed bent arm resting at the waist, as in the reference character.
      strokePath(ctx, [[376, 500], [402, 544], [372, 585]], jacketShadow, 28);
      strokePath(ctx, [[376, 500], [402, 544], [372, 585]], INK, 8);
    }
  }

  // Jacket silhouette and shirt.
  fillPath(ctx, [
    [235, 479], [269, 470], [300, 485], [331, 470], [365, 479],
    [382, 683], [218, 683],
  ], jacket, INK, 10);
  fillPath(ctx, [
    [276, 480], [300, 493], [324, 480], [338, 680], [262, 680],
  ], shirt, INK, 5);

  // Jacket lapels.
  fillPath(ctx, [[260, 477], [292, 501], [274, 551], [244, 500]], "#c39162", INK, 5);
  fillPath(ctx, [[340, 477], [308, 501], [327, 551], [358, 500]], "#c39162", INK, 5);
  strokePath(ctx, [[245, 550], [239, 661]], "#e3bb8d", 5);
  strokePath(ctx, [[355, 550], [361, 661]], "#e3bb8d", 5);

  // Pocket and buttons.
  roundedRect(ctx, 235, 578, 39, 39, 2, jacket, INK, 5);
  strokePath(ctx, [[238, 586], [271, 586]], "#e6c391", 4);
  for (const y of [551, 594, 637]) {
    ctx.beginPath();
    ctx.arc(311, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#e8bd4c";
    ctx.fill();
    ctx.strokeStyle = "#6a4b2d";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Waist belt and buckle.
  strokePath(ctx, [[221, 680], [379, 680]], "#4a302b", 17);
  roundedRect(ctx, 287, 666, 28, 28, 4, "#e7bd51", INK, 5);
  roundedRect(ctx, 294, 672, 14, 16, 2, "#6b4a30", INK, 2);

  // Holster / utility pouch, deliberately non-weapon-specific.
  if (holster) {
    fillPath(ctx, [[205, 630], [240, 630], [242, 784], [221, 811], [197, 784]], "#5a4137", INK, 8);
    strokePath(ctx, [[210, 649], [230, 649], [229, 760], [218, 780]], "#c8a77b", 3);
    strokePath(ctx, [[203, 657], [237, 657]], "#d6b88a", 4);
  }

  // Long narrow legs, characteristic of the 2D western cartoon.
  const legOffsetL = action === "walk" ? gait * 24 : 0;
  const legOffsetR = action === "walk" ? -gait * 24 : 0;
  strokePath(ctx, [[266, 700], [266 + legOffsetL, 930]], INK, 10);
  strokePath(ctx, [[337, 700], [337 + legOffsetR, 930]], INK, 10);
  // Simple dark boots.
  fillPath(ctx, [[250 + legOffsetL, 925], [279 + legOffsetL, 925], [289 + legOffsetL, 953], [244 + legOffsetL, 953]], "#342b34", INK, 6);
  fillPath(ctx, [[322 + legOffsetR, 925], [351 + legOffsetR, 925], [363 + legOffsetR, 953], [316 + legOffsetR, 953]], "#342b34", INK, 6);

  // Hands remain minimal ink-outlined shapes.
  ctx.beginPath();
  ctx.arc(213, 644 + leftSwing, 13, 0, Math.PI * 2);
  ctx.fillStyle = "#e8c7ac";
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.stroke();
  const rightHand = action === "tip-hat"
    ? [246, 550]
    : action === "offer"
      ? [458, 546]
      : action === "walk"
        ? [380, 648 + rightSwing]
        : [372, 585];
  ctx.beginPath();
  ctx.arc(rightHand[0], rightHand[1], 13, 0, Math.PI * 2);
  ctx.fillStyle = "#e8c7ac";
  ctx.fill();
  ctx.stroke();
  ctx.restore();
};

export const drawWesternCartoon = (
  canvas: HTMLCanvasElement,
  options: WesternCharacterOptions,
) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas context unavailable");
  const role = options.role ?? "cowboy";
  const action = options.action ?? "idle";
  const expression = options.expression ?? "deadpan";
  const hat = options.hat ?? (role === "bartender" ? "none" : "cowboy");
  const moustache = options.moustache ?? role !== "bartender";
  const holster = options.holster ?? (role === "cowboy" || role === "sheriff");

  ctx.clearRect(0, 0, W, H);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Slight foot-to-head breathing; all motion is frame-deterministic.
  drawBody(ctx, options.frame + (options.seed ?? 1) * 0.1, action, role, holster);

  // Oversized round white head with a quiet cool shadow at its lower edge.
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(300, 367, 112, 101, 0, 0, Math.PI * 2);
  const head = ctx.createLinearGradient(255, 270, 325, 475);
  head.addColorStop(0, "#fffdfc");
  head.addColorStop(0.63, SKIN);
  head.addColorStop(1, "#d8d8e6");
  ctx.fillStyle = head;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 11;
  ctx.stroke();
  ctx.restore();

  // Wide brim overlaps the head's crown, matching the supplied character language.
  drawHat(ctx, hat, options.frame, action);

  drawFace(ctx, expression, options.frame);
  if (moustache) drawMoustache(ctx);
  else strokePath(ctx, [[282, 419], [318, 419]], "#4b2028", 6);

  // Straw / dry grass at the corner of the mouth.
  if (moustache && role !== "bartender") {
    strokePath(ctx, [[267, 414], [229, 405], [199, 411]], "#d9b34a", 4);
    strokePath(ctx, [[201, 411], [189, 424]], "#d9b34a", 2);
    strokePath(ctx, [[203, 410], [193, 398]], "#d9b34a", 2);
  }

  // Outline is intentionally bold and graphic, not a 3D shaded face.
};
