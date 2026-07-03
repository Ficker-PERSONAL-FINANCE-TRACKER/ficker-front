import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useCurrentFrame as useFrame, useVideoConfig } from "remotion";
import { colors, radius, shadow } from "../theme";
import { FONT } from "../fonts";

const IMG_W = 3840;
const IMG_H = 2160;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

// Keyframes da câmera (px,py em coords 1920x1080; z = escala da imagem, 0.5 = tela cheia).
// Pares repetidos = "dwell" (câmera parada sobre o elemento).
type Key = { f: number; px: number; py: number; z: number };
const KEYS: Key[] = [
  { f: 0, px: 960, py: 430, z: 0.5 }, // panorama (Início)
  { f: 62, px: 960, py: 430, z: 0.5 },
  { f: 112, px: 545, py: 150, z: 0.92 }, // Ações rápidas
  { f: 158, px: 545, py: 150, z: 0.92 },
  { f: 208, px: 545, py: 305, z: 0.88 }, // Saldo + Visão geral
  { f: 252, px: 545, py: 305, z: 0.88 },
  { f: 302, px: 1080, py: 205, z: 0.9 }, // Teto de gastos
  { f: 346, px: 1080, py: 205, z: 0.9 },
  { f: 396, px: 1080, py: 398, z: 0.92 }, // Objetivos
  { f: 440, px: 1080, py: 398, z: 0.92 },
  { f: 490, px: 1620, py: 285, z: 0.86 }, // Meus cartões
  { f: 540, px: 1620, py: 285, z: 0.86 },
  { f: 600, px: 960, py: 430, z: 0.5 }, // pull back (panorama, tela cheia)
];

const camAt = (frame: number, prop: "px" | "py" | "z") => {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i];
    const b = KEYS[i + 1];
    if (frame <= b.f) {
      return interpolate(frame, [a.f, b.f], [a[prop], b[prop]], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.ease),
      });
    }
  }
  return KEYS[KEYS.length - 1][prop];
};

const TOURS = [
  { start: 116, end: 152, badge: "AÇÕES RÁPIDAS", title: "Registre em um toque", desc: "Adicione entrada, saída ou cartão direto do painel — sem trocar de tela." },
  { start: 212, end: 246, badge: "SALDO", title: "Seu saldo e a visão geral", desc: "Acompanhe o saldo atual e a evolução das suas movimentações." },
  { start: 306, end: 340, badge: "TETO DE GASTOS", title: "Planejado x real, em tempo real", desc: "A barra fica verde, amarela ou vermelha conforme você se aproxima do limite." },
  { start: 400, end: 434, badge: "OBJETIVOS", title: "Metas com progresso visual", desc: "Viagem, reserva, carro — veja quanto já conquistou em cada objetivo." },
  { start: 494, end: 534, badge: "MEUS CARTÕES", title: "Cartões e faturas num só lugar", desc: "Veja a fatura, o vencimento e registre compras sem sair do app." },
];

const TourCallout: React.FC<{ start: number; end: number; badge: string; title: string; desc: string }> = ({ start, end, badge, title, desc }) => {
  const frame = useFrame();
  const op = Math.min(
    interpolate(frame, [start, start + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [end - 12, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  if (op <= 0.001) return null;
  const y = interpolate(op, [0, 1], [22, 0]);
  return (
    <div style={{ position: "absolute", left: "50%", top: 858, width: 1040, transform: `translateX(-50%) translateY(${y}px)`, opacity: op, background: colors.white, borderRadius: radius.lg, boxShadow: shadow.float, border: `1px solid ${colors.line}`, padding: "22px 30px", fontFamily: FONT, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: colors.purpleSoft, color: colors.purple, fontWeight: 700, fontSize: 14, padding: "4px 14px", borderRadius: radius.pill, marginBottom: 8, letterSpacing: 0.5 }}>{badge}</div>
      <div style={{ fontSize: 28, fontWeight: 800, color: colors.ink, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 19, color: colors.muted, lineHeight: 1.4 }}>{desc}</div>
    </div>
  );
};

/** Câmera única navegando pelo painel (pan/zoom contínuo, sem cortes). */
export const SceneDashboardTour: React.FC = () => {
  const frame = useCurrentFrame();
  const px = camAt(frame, "px");
  const py = camAt(frame, "py");
  const z = camAt(frame, "z");

  const ix = px * 2;
  const iy = py * 2;
  const offX = clamp(960 - ix * z, 1920 - IMG_W * z, 0);
  const offY = clamp(400 - iy * z, 1080 - IMG_H * z, 0);

  return (
    <AbsoluteFill style={{ background: colors.bg, overflow: "hidden" }}>
      <Img
        src={staticFile("dash-hires.png")}
        style={{ position: "absolute", left: 0, top: 0, width: IMG_W, height: IMG_H, transform: `translate(${offX}px, ${offY}px) scale(${z})`, transformOrigin: "0 0" }}
      />
      {TOURS.map((t) => (
        <TourCallout key={t.badge} {...t} />
      ))}
    </AbsoluteFill>
  );
};
