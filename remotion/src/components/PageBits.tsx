import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Input, Button } from "antd";
import { SearchOutlined, CalendarOutlined } from "@ant-design/icons";
import { colors, radius, gradients } from "../theme";
import { FONT } from "../fonts";

export const SearchBox: React.FC<{ w?: number }> = ({ w = 320 }) => (
  <Input prefix={<SearchOutlined style={{ color: colors.muted }} />} placeholder="Pesquisar..." style={{ width: w, height: 42, borderRadius: 12 }} />
);

export const PrimaryBtn: React.FC<{ label: string; icon?: React.ReactNode }> = ({ label, icon }) => (
  <Button type="primary" icon={icon} style={{ height: 42, borderRadius: 12, background: colors.purple, borderColor: colors.purple, fontWeight: 600, padding: "0 22px" }}>
    {label}
  </Button>
);

export const FilterBtn: React.FC = () => (
  <Button type="primary" icon={<CalendarOutlined />} style={{ height: 42, borderRadius: 12, background: colors.purple, borderColor: colors.purple, fontWeight: 600 }}>
    Filtrar
  </Button>
);

export const PeriodLabel: React.FC<{ text?: string }> = ({ text = "Julho de 2026" }) => (
  <span style={{ color: colors.muted, fontSize: 15, fontWeight: 500, fontFamily: FONT }}>{text}</span>
);

/** Caption (lower-third) explicando a tela — com mais destaque/ênfase. */
export const PageCallout: React.FC<{ badge: string; title: string; desc: string; delay?: number; exitAt?: number }> = ({ badge, title, desc, delay = 22, exitAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 24 });
  // saída opcional (ex.: some quando um modal assume o foco)
  const out = exitAt == null ? 1 : interpolate(frame, [exitAt, exitAt + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const op = s * out;
  if (op <= 0.001) return null;
  // "pop" sutil de escala para dar ênfase ao entrar
  const pop = interpolate(s, [0, 1], [0.94, 1]);
  return (
    <div
      style={{
        position: "absolute",
        left: "calc(50% + 125px)",
        bottom: 42,
        transform: `translateX(-50%) translateY(${interpolate(op, [0, 1], [24, 0])}px) scale(${pop})`,
        opacity: op,
        width: 980,
        background: colors.white,
        borderRadius: radius.lg,
        // elevação forte + halo roxo para separar do conteúdo e ganhar ênfase
        boxShadow: "0 30px 90px rgba(17,20,45,0.30), 0 10px 26px rgba(108,93,211,0.20)",
        border: "1px solid rgba(108,93,211,0.20)",
        padding: "22px 30px 24px",
        fontFamily: FONT,
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* barra de destaque no topo */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, background: gradients.brand }} />
      <span style={{ display: "inline-block", background: colors.purpleSoft, color: colors.purple, fontWeight: 800, fontSize: 14, padding: "5px 16px", borderRadius: radius.pill, marginBottom: 8, letterSpacing: 0.6 }}>{badge}</span>
      <div style={{ fontSize: 27, fontWeight: 800, color: colors.ink, marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 18, color: colors.muted }}>{desc}</div>
    </div>
  );
};

/** Entrada suave do corpo da página. */
export const PageReveal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 24 });
  return <div style={{ opacity: s, transform: `translateY(${interpolate(s, [0, 1], [22, 0])}px)`, height: "100%" }}>{children}</div>;
};
