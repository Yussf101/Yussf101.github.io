/**
 * Pure scroll choreography, 3D portrait kinematics, and safe mailto helpers.
 * Kept framework-agnostic so unit tests verify math directly under Node.
 */

export function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

/** Hermite smoothstep interpolation across [0, 1]. */
export function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/**
 * Exponentially damped interpolation towards target over dtMs with time constant tauMs.
 * Matches desktop (tau=65ms) and touch/coarse mobile (tau=100ms) feel.
 */
export function damp(current: number, target: number, dtMs: number, tauMs: number): number {
  if (tauMs <= 0 || dtMs <= 0) return target;
  const alpha = 1 - Math.exp(-dtMs / tauMs);
  return current + (target - current) * alpha;
}

export interface PortraitFrameParams {
  progress: number;
  dx: number;
  dy: number;
  startScaleX: number;
  startScaleY: number;
  startRadius?: number;
  endRadius?: number;
}

export interface PortraitFrameResult {
  transform: string;
  borderRadius: string;
  willChange: "transform" | "auto";
}

/**
 * Computes the exact 3D perspective flip transform for the hero-to-bio portrait card.
 */
export function computePortraitFrame({
  progress,
  dx,
  dy,
  startScaleX,
  startScaleY,
  startRadius = 9,
  endRadius = 16,
}: PortraitFrameParams): PortraitFrameResult {
  const h = clamp(progress, 0, 1);
  const sx = startScaleX + (1 - startScaleX) * h;
  const sy = startScaleY + (1 - startScaleY) * h;
  const smooth = smoothstep(h);
  const tx = dx * (1 - h);
  const ty = dy * (1 - h);
  const radius = startRadius + (endRadius - startRadius) * h;

  return {
    transform: `perspective(1200px) translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)}) rotateY(${(180 * smooth).toFixed(2)}deg)`,
    borderRadius: `${radius.toFixed(2)}px`,
    willChange: h > 0 && h < 1 ? "transform" : "auto",
  };
}

/**
 * Normalized section scroll progress: 0 when top enters bottom of viewport,
 * 1 when bottom exits top of viewport.
 */
export function computeSectionProgress(
  viewportHeight: number,
  rectTop: number,
  rectHeight: number
): number {
  const total = rectHeight + viewportHeight;
  if (total <= 0) return 0;
  return clamp((viewportHeight - rectTop) / total, 0, 1);
}

export interface MailtoDraftInput {
  to: string;
  name: string;
  email: string;
  message: string;
  lang: "en" | "fr";
}

/**
 * Builds a properly encoded mailto: URL in JavaScript (avoids HTML form action="mailto:" warnings).
 */
export function buildMailtoHref({ to, name, email, message, lang }: MailtoDraftInput): string {
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

  const subject =
    lang === "fr"
      ? `Contact Portfolio — ${cleanName || "Opportunité PFE"}`
      : `Portfolio Inquiry — ${cleanName || "PFE Opportunity"}`;

  const bodyLines =
    lang === "fr"
      ? [
          `Bonjour Youssef,`,
          "",
          cleanMessage,
          "",
          `---`,
          `Nom : ${cleanName}`,
          `Email : ${cleanEmail}`,
        ]
      : [
          `Hi Youssef,`,
          "",
          cleanMessage,
          "",
          `---`,
          `Name: ${cleanName}`,
          `Email: ${cleanEmail}`,
        ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });

  return `mailto:${encodeURIComponent(to)}?${params.toString().replace(/\+/g, "%20")}`;
}
