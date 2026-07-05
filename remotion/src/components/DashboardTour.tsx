import React, { useEffect, useState } from "react";
import { AbsoluteFill, Easing, continueRender, delayRender, interpolate, useCurrentFrame } from "remotion";
import { colors, radius } from "../theme";
import { FONT } from "../fonts";

export type TourStep = { tour: string; badge: string; title: string; desc: string; placement?: "top" | "bottom" };

type Rect = { x: number; y: number; width: number; height: number; radius: number };

const COMP_W = 1920;
const COMP_H = 1080;
const MARGIN = 56;
const ZOOM = 1.14;
const PAD = 10;

/** Rects de fallback (coords naturais aprox. em 1920x1080) caso a medição falhe. */
const FALLBACK: Rect[] = [
  { x: 250, y: 78, width: 540, height: 120, radius: 26 }, // acoes
  { x: 250, y: 210, width: 540, height: 300, radius: 26 }, // saldo
  { x: 812, y: 78, width: 540, height: 210, radius: 26 }, // teto
  { x: 812, y: 300, width: 540, height: 210, radius: 26 }, // objetivos
  { x: 1374, y: 78, width: 540, height: 432, radius: 26 }, // cartoes
];

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/**
 * Mede a posição de layout de um elemento (offsetLeft/Top acumulados). Ao contrário
 * de getBoundingClientRect, NÃO é afetado pelo transform de escala que o Remotion
 * Studio aplica ao preview — então o recorte fica alinhado tanto no Studio quanto no render.
 */
function naturalRect(el: HTMLElement): Rect {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node) {
    // O Remotion mantém um portal off-screen (position:fixed em top:-999999px,
    // ver remotion/portal-node) que aparece no topo da cadeia de offsetParent
    // durante a medição. Sem parar aqui, esse offset gigante corromperia o Y e
    // jogaria a câmera/holofote pra fora da tela. Os AbsoluteFill intermediários
    // ficam em (0,0), então parar no primeiro ancestral fixed preserva a posição
    // natural do card dentro da composição.
    if (window.getComputedStyle(node).position === "fixed") break;
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  const cr = parseFloat(window.getComputedStyle(el).borderRadius || "16");
  return { x, y, width: el.offsetWidth, height: el.offsetHeight, radius: Number.isNaN(cr) ? 16 : cr };
}

/**
 * Reaproveita apenas a LÓGICA do onboarding real (dar foco na parte em questão) com um
 * ZOOM na câmera sobre o card em foco + máscara escura recortada, mostrando o texto no
 * estilo dos callouts anteriores (badge · título · descrição). Envolve o painel para que
 * o mesmo transform controle o zoom do conteúdo e o recorte do holofote.
 */
export const DashboardTour: React.FC<{ steps: TourStep[]; starts: number[]; trans?: number; endAt: number; children: React.ReactNode }> = ({
  steps,
  starts,
  trans = 22,
  endAt,
  children,
}) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender("measure-dashboard-tour"));
  const [rects, setRects] = useState<Rect[] | null>(null);

  useEffect(() => {
    const measured = steps.map((s, i) => {
      const el = document.querySelector(`[data-tour="${s.tour}"]`) as HTMLElement | null;
      if (!el) return FALLBACK[i] ?? FALLBACK[0];
      const r = naturalRect(el);
      return { x: r.x - PAD, y: r.y - PAD, width: r.width + PAD * 2, height: r.height + PAD * 2, radius: r.radius + PAD };
    });
    setRects(measured);
    continueRender(handle);
  }, [handle, steps]);

  const at = (prop: keyof Rect) => {
    if (!rects) return 0;
    if (frame <= starts[0]) return rects[0][prop];
    for (let i = 0; i < starts.length - 1; i++) {
      const holdEnd = starts[i + 1] - trans;
      if (frame <= holdEnd) return rects[i][prop];
      if (frame <= starts[i + 1]) {
        return interpolate(frame, [holdEnd, starts[i + 1]], [rects[i][prop], rects[i + 1][prop]], { easing: Easing.inOut(Easing.ease) });
      }
    }
    return rects[rects.length - 1][prop];
  };

  // escala da câmera: entra suave e volta ao normal no fim
  const s = interpolate(frame, [0, 26, endAt - 26, endAt], [1, ZOOM, ZOOM, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // rect natural em foco + centro
  const F: Rect = { x: at("x"), y: at("y"), width: at("width"), height: at("height"), radius: at("radius") };
  const ocx = F.x + F.width / 2;
  const ocy = F.y + F.height / 2;
  const halfW = (F.width * s) / 2;
  const halfH = (F.height * s) / 2;

  // alvo na tela (mantém o elemento no lugar, mas contido dentro das margens)
  const tgtX = MARGIN + halfW > COMP_W - MARGIN - halfW ? COMP_W / 2 : clamp(ocx, MARGIN + halfW, COMP_W - MARGIN - halfW);
  const tgtY = MARGIN + halfH > COMP_H - MARGIN - halfH ? COMP_H / 2 : clamp(ocy, MARGIN + halfH, COMP_H - MARGIN - halfH);
  const tx = tgtX - ocx * s;
  const ty = tgtY - ocy * s;

  // recorte iluminado (elemento em foco, já com o zoom aplicado)
  const zx = tgtX - halfW;
  const zy = tgtY - halfH;
  const zw = F.width * s;
  const zh = F.height * s;
  const zr = F.radius * s;

  let idx = 0;
  for (let i = 0; i < starts.length; i++) if (frame >= starts[i]) idx = i;
  const step = steps[idx];

  const overlayOp = rects
    ? Math.min(
        interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        interpolate(frame, [endAt - 16, endAt], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      )
    : 0;

  const appear = interpolate(frame, [starts[idx], starts[idx] + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const nextStart = starts[idx + 1];
  const disappear = nextStart == null ? 1 : interpolate(frame, [nextStart - trans, nextStart - trans + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const calloutOp = Math.min(appear, disappear);

  // posição do callout (abaixo do recorte; se não couber, acima), contido na tela
  const bw = 430;
  const bh = 168;
  const gap = 18;
  let top = zy + zh + gap;
  if (top + bh > COMP_H - 24) top = zy - bh - gap;
  top = clamp(top, 24, COMP_H - bh - 24);
  const left = clamp(zx, 24, COMP_W - bw - 24);

  return (
    <AbsoluteFill>
      {/* painel com o zoom da câmera aplicado */}
      <AbsoluteFill style={{ transform: rects ? `translate(${tx}px, ${ty}px) scale(${s})` : undefined, transformOrigin: "0 0" }}>{children}</AbsoluteFill>

      {rects && (
        <AbsoluteFill style={{ zIndex: 50, opacity: overlayOp, fontFamily: FONT, pointerEvents: "none" }}>
          <svg width={COMP_W} height={COMP_H} style={{ position: "absolute", inset: 0 }}>
            <defs>
              <mask id="dashboard-tour-mask">
                <rect x="0" y="0" width={COMP_W} height={COMP_H} fill="white" />
                <rect x={zx} y={zy} rx={zr} ry={zr} width={zw} height={zh} fill="black" />
              </mask>
            </defs>
            <rect x="0" y="0" width={COMP_W} height={COMP_H} fill="rgba(17,20,45,0.55)" mask="url(#dashboard-tour-mask)" />
            <rect x={zx} y={zy} rx={zr} ry={zr} width={zw} height={zh} fill="transparent" stroke="#ffffff" strokeWidth="2.5" />
          </svg>

          {/* texto da seção no estilo dos callouts anteriores (badge · título · descrição) */}
          <div
            style={{
              position: "absolute",
              top,
              left,
              width: bw,
              opacity: calloutOp,
              transform: `translateY(${interpolate(calloutOp, [0, 1], [12, 0])}px)`,
              background: colors.white,
              borderRadius: radius.md,
              boxShadow: "0 30px 80px rgba(17,20,45,0.34), 0 10px 26px rgba(108,93,211,0.20)",
              border: "1px solid rgba(108,93,211,0.16)",
              padding: "22px 26px 24px",
            }}
          >
            <span style={{ display: "inline-block", background: colors.purpleSoft, color: colors.purple, fontWeight: 800, fontSize: 13, padding: "5px 14px", borderRadius: radius.pill, marginBottom: 10, letterSpacing: 0.6 }}>
              {step.badge}
            </span>
            <div style={{ fontSize: 25, fontWeight: 800, color: colors.ink, marginBottom: 6, lineHeight: 1.15 }}>{step.title}</div>
            <div style={{ fontSize: 17, color: colors.muted, lineHeight: 1.4 }}>{step.desc}</div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
