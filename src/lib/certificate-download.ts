import type { Lang } from "./store";

type CertificateImageOptions = {
  lang: Lang;
  name: string;
  stars: number;
  maxStars: number;
  eligible: boolean;
};

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  fill: string,
  stroke?: string,
) {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  ctx.restore();
}

function drawCornerAccent(ctx: CanvasRenderingContext2D, x: number, y: number, dx: number, dy: number) {
  ctx.save();
  ctx.strokeStyle = "#c99b44";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y + dy * 48);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dx * 48, y);
  ctx.stroke();

  ctx.translate(x + dx * 20, y + dy * 20);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = "#4d9080";
  ctx.fillRect(-7, -7, 14, 14);
  ctx.restore();
}

export async function downloadCertificateImage({
  lang,
  name,
  stars,
  maxStars,
  eligible,
}: CertificateImageOptions): Promise<void> {
  if (typeof document !== "undefined" && "fonts" in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts if font loading fails
    }
  }

  const W = 2400;
  const H = 1700;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  const en = lang === "en";
  const clampedStars = Math.max(0, Math.min(maxStars, stars));
  const displayName = name.trim() || (en ? "Talib-e-Ilm" : "طالب علم");
  const safeFileName =
    displayName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "student";

  // Background
  ctx.fillStyle = "#fcfaf5";
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative glow
  const grad = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 1180);
  grad.addColorStop(0, "rgba(255, 253, 248, 0.92)");
  grad.addColorStop(1, "rgba(229, 244, 239, 0.55)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Double gold outer border
  ctx.strokeStyle = "#cfa04f";
  ctx.lineWidth = 10;
  ctx.strokeRect(64, 64, W - 128, H - 128);
  ctx.lineWidth = 3;
  ctx.strokeRect(86, 86, W - 172, H - 172);

  // Inner teal accent border
  ctx.strokeStyle = "#6fb3a0";
  ctx.lineWidth = 3;
  ctx.strokeRect(108, 108, W - 216, H - 216);

  // Four corner ornaments
  drawCornerAccent(ctx, 130, 130, 1, 1);
  drawCornerAccent(ctx, W - 130, 130, -1, 1);
  drawCornerAccent(ctx, 130, H - 130, 1, -1);
  drawCornerAccent(ctx, W - 130, H - 130, -1, -1);

  // Top medallion emblem
  ctx.save();
  ctx.beginPath();
  ctx.arc(W / 2, 238, 68, 0, Math.PI * 2);
  ctx.fillStyle = "#eaf6f2";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#2f7a6c";
  ctx.stroke();
  drawStar(ctx, W / 2, 238, 34, 15, "#d9a94b", "#b58427");
  ctx.restore();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Bismillah
  ctx.direction = "rtl";
  ctx.fillStyle = "#254d44";
  ctx.font = '600 54px "Amiri", Georgia, serif';
  ctx.fillText("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", W / 2, 372);

  // Academy label
  ctx.direction = "ltr";
  ctx.fillStyle = "#527169";
  ctx.font = "700 30px Arial, sans-serif";
  ctx.fillText("INTERNATIONAL LEARN QURAN ACADEMY", W / 2, 452);

  // Certificate main title
  ctx.direction = en ? "ltr" : "rtl";
  ctx.fillStyle = "#1f473e";
  ctx.font = en
    ? '700 72px "Cinzel", Georgia, serif'
    : '700 66px "Noto Nastaliq Urdu", Georgia, serif';
  ctx.fillText(
    en ? "Certificate of Islamic Ethics & Worship" : "اخلاق و عبادات کی سند",
    W / 2,
    566,
  );

  // Ornamental rule
  ctx.fillStyle = "#d9a94b";
  ctx.fillRect(W / 2 - 220, 628, 440, 4);

  // Awarded subtitle
  ctx.fillStyle = "#486860";
  ctx.font = en
    ? 'italic 42px "EB Garamond", Georgia, serif'
    : '400 44px "Noto Nastaliq Urdu", Georgia, serif';
  ctx.fillText(
    eligible
      ? en
        ? "Awarded with pride to"
        : "فخر کے ساتھ پیش کی جاتی ہے"
      : en
        ? "Achievement certificate preview"
        : "سند کا پیش نظارہ",
    W / 2,
    708,
  );

  // Student name
  ctx.fillStyle = "#1a3c35";
  ctx.font = en
    ? '700 94px "Cinzel", Georgia, serif'
    : '700 84px "Noto Nastaliq Urdu", Georgia, serif';
  ctx.fillText(displayName, W / 2, 838);

  // Gold underline beneath name
  ctx.fillStyle = "#cfa04f";
  ctx.fillRect(W / 2 - 520, 910, 1040, 4);

  // Body description
  ctx.fillStyle = "#31534b";
  ctx.font = en
    ? '400 40px "EB Garamond", Georgia, serif'
    : '400 40px "Noto Nastaliq Urdu", Georgia, serif';
  ctx.fillText(
    eligible
      ? en
        ? "For completing all five chapter assessments in Ikhlaqiat-o-Ibadat."
        : "اخلاقیات و عبادات کے پانچوں ابواب کی مشقیں مکمل کرنے پر۔"
      : en
        ? "For learning, reflection and practice in Ikhlaqiat-o-Ibadat."
        : "اخلاقیات و عبادات میں علم، غور و فکر اور مشق کے لیے۔",
    W / 2,
    1000,
  );

  // Visual star row showing the exact selected star count out of maxStars
  const starGap = 62;
  const rowWidth = (maxStars - 1) * starGap;
  const startX = W / 2 - rowWidth / 2;
  const starsY = 1095;
  for (let i = 0; i < maxStars; i++) {
    const filled = i < clampedStars;
    drawStar(
      ctx,
      startX + i * starGap,
      starsY,
      24,
      11,
      filled ? "#dfb14c" : "#ede7d8",
      filled ? "#b98627" : "#cfc5ad",
    );
  }

  // Earned stars badge pill
  const pillW = 640;
  const pillH = 88;
  ctx.save();
  ctx.fillStyle = "#fbf4e3";
  ctx.strokeStyle = "#d9a94b";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(W / 2 - pillW / 2, 1148, pillW, pillH, 44);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#2b564c";
  ctx.font = en
    ? "700 36px Arial, sans-serif"
    : '700 36px "Noto Nastaliq Urdu", Georgia, serif';
  ctx.fillText(
    en
      ? `Earned Stars: ${clampedStars} / ${maxStars}`
      : `حاصل کردہ ستارے: ${clampedStars} / ${maxStars}`,
    W / 2,
    1194,
  );
  ctx.restore();

  // Signature area
  const leftX = W * 0.28;
  const rightX = W * 0.72;
  const sigY = 1400;

  ctx.direction = "rtl";
  ctx.fillStyle = "#23473f";
  ctx.font = '700 40px "Noto Nastaliq Urdu", Georgia, serif';
  ctx.fillText("شعبۂ تعلیم و تربیت", leftX, sigY);

  ctx.direction = "ltr";
  ctx.fillStyle = "#23473f";
  ctx.font = '600 36px "EB Garamond", Georgia, serif';
  const dateText = new Date().toLocaleDateString(en ? "en-GB" : "ur-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  ctx.fillText(`ILQA · ${dateText}`, rightX, sigY);

  ctx.strokeStyle = "#c9b385";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(leftX - 240, sigY + 52);
  ctx.lineTo(leftX + 240, sigY + 52);
  ctx.moveTo(rightX - 240, sigY + 52);
  ctx.lineTo(rightX + 240, sigY + 52);
  ctx.stroke();

  ctx.direction = en ? "ltr" : "rtl";
  ctx.fillStyle = "#527169";
  ctx.font = en
    ? "600 24px Arial, sans-serif"
    : '600 28px "Noto Nastaliq Urdu", Georgia, serif';
  ctx.fillText(en ? "ACADEMY DIRECTOR" : "اکیڈمی ڈائریکٹر", leftX, sigY + 95);
  ctx.fillText(
    eligible
      ? en
        ? "CHAPTER ASSESSMENTS COMPLETED"
        : "پانچوں ابواب مکمل"
      : en
        ? "PROGRESS PREVIEW"
        : "پیش رفت کا پیش نظارہ",
    rightX,
    sigY + 95,
  );

  // Download as high-resolution PNG image
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/png"),
  );
  if (!blob) throw new Error("Failed to generate certificate image");

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Ikhlaqiat-o-Ibadat-Certificate-${safeFileName}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
