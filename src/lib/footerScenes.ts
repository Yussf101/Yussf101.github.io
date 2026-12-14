export interface FooterSceneRenderer {
  draw: (
    backCtx: CanvasRenderingContext2D,
    frontCtx: CanvasRenderingContext2D,
    width: number,
    height: number,
    elapsedSeconds: number
  ) => void;
}

/* ── GITOPS PIPE (Push -> Gate Stages -> Release Tag -> Rollout) ────────── */
export function createGitOpsFooterRenderer(): FooterSceneRenderer {
  const pushNode = { x: 0.08, y: 0.5 };
  const gateNodes = [
    { x: 0.35, y: 0.22, label: "LINT" },
    { x: 0.35, y: 0.5, label: "TEST" },
    { x: 0.35, y: 0.78, label: "BUILD" },
  ];
  const tagNode = { x: 0.64, y: 0.5 };
  const clusterNodes = [
    { x: 0.91, y: 0.18 },
    { x: 0.91, y: 0.39 },
    { x: 0.91, y: 0.61 },
    { x: 0.91, y: 0.82 },
  ];

  function drawCubic(
    ctx: CanvasRenderingContext2D,
    ax: number,
    ay: number,
    bx: number,
    by: number
  ) {
    const mx = (ax + bx) * 0.5;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.bezierCurveTo(mx, ay, mx, by, bx, by);
    ctx.stroke();
  }

  function evalCubic(
    u: number,
    ax: number,
    ay: number,
    bx: number,
    by: number
  ): [number, number] {
    const mx = (ax + bx) * 0.5;
    const inv = 1 - u;
    const px = inv * inv * inv * ax + 3 * inv * inv * u * mx + 3 * inv * u * u * mx + u * u * u * bx;
    const py = inv * inv * inv * ay + 3 * inv * inv * u * ay + 3 * inv * u * u * by + u * u * u * by;
    return [px, py];
  }

  return {
    draw(backCtx, frontCtx, width, height, t) {
      const px = pushNode.x * width;
      const py = pushNode.y * height;
      const tx = tagNode.x * width;
      const ty = tagNode.y * height;

      backCtx.strokeStyle = "rgba(20, 20, 20, 0.16)";
      backCtx.lineWidth = 1.25;
      for (let i = 0; i < gateNodes.length; i++) {
        const gx = gateNodes[i].x * width;
        const gy = gateNodes[i].y * height;
        drawCubic(backCtx, px, py, gx, gy);
        drawCubic(backCtx, gx, gy, tx, ty);
      }

      frontCtx.strokeStyle = "rgba(20, 20, 20, 0.22)";
      frontCtx.lineWidth = 1.25;
      for (let i = 0; i < clusterNodes.length; i++) {
        drawCubic(frontCtx, tx, ty, clusterNodes[i].x * width, clusterNodes[i].y * height);
      }

      for (let run = 0; run < 2; run++) {
        const cycle = (t * 0.36 + run * 0.5) % 1;
        if (cycle < 0.34) {
          const u = cycle / 0.34;
          for (let i = 0; i < gateNodes.length; i++) {
            const [dotX, dotY] = evalCubic(u, px, py, gateNodes[i].x * width, gateNodes[i].y * height);
            frontCtx.fillStyle = "#141414";
            frontCtx.beginPath();
            frontCtx.arc(dotX, dotY, 2.8, 0, Math.PI * 2);
            frontCtx.fill();
          }
        } else if (cycle < 0.67) {
          const u = (cycle - 0.34) / 0.33;
          for (let i = 0; i < gateNodes.length; i++) {
            const [dotX, dotY] = evalCubic(u, gateNodes[i].x * width, gateNodes[i].y * height, tx, ty);
            frontCtx.fillStyle = "#141414";
            frontCtx.beginPath();
            frontCtx.arc(dotX, dotY, 2.8, 0, Math.PI * 2);
            frontCtx.fill();
          }
        } else {
          const u = (cycle - 0.67) / 0.33;
          for (let i = 0; i < clusterNodes.length; i++) {
            const [dotX, dotY] = evalCubic(u, tx, ty, clusterNodes[i].x * width, clusterNodes[i].y * height);
            frontCtx.fillStyle = "#141414";
            frontCtx.fillRect(dotX - 3, dotY - 2, 6, 4);
          }
        }
      }

      frontCtx.fillStyle = "#141414";
      frontCtx.beginPath();
      frontCtx.arc(px, py, 6.5, 0, Math.PI * 2);
      frontCtx.fill();

      frontCtx.font = '600 9.5px "Space Grotesk", ui-monospace, monospace';
      frontCtx.textAlign = "center";
      frontCtx.textBaseline = "middle";
      for (let i = 0; i < gateNodes.length; i++) {
        const g = gateNodes[i];
        const gx = g.x * width;
        const gy = g.y * height;
        frontCtx.fillStyle = "#ffffff";
        frontCtx.strokeStyle = "#141414";
        frontCtx.lineWidth = 1.4;
        frontCtx.fillRect(gx - 22, gy - 10, 44, 20);
        frontCtx.strokeRect(gx - 22, gy - 10, 44, 20);
        frontCtx.fillStyle = "#141414";
        frontCtx.fillText(g.label, gx, gy + 0.5);
      }

      frontCtx.save();
      frontCtx.translate(tx, ty);
      frontCtx.rotate(Math.PI / 4);
      frontCtx.fillStyle = "#141414";
      frontCtx.fillRect(-10, -10, 20, 20);
      frontCtx.restore();
      frontCtx.fillStyle = "#ffffff";
      frontCtx.beginPath();
      frontCtx.arc(tx, ty, 3, 0, Math.PI * 2);
      frontCtx.fill();

      for (let i = 0; i < clusterNodes.length; i++) {
        const cx = clusterNodes[i].x * width;
        const cy = clusterNodes[i].y * height;
        frontCtx.fillStyle = "#ffffff";
        frontCtx.strokeStyle = "#141414";
        frontCtx.lineWidth = 1.6;
        frontCtx.beginPath();
        frontCtx.arc(cx, cy, 4.4, 0, Math.PI * 2);
        frontCtx.fill();
        frontCtx.stroke();
      }
    },
  };
}
