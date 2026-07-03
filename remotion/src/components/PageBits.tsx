import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Input, Button } from "antd";
import { SearchOutlined, CalendarOutlined } from "@ant-design/icons";
import { colors, radius, shadow } from "../theme";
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

/** Caption (lower-third) explicando a tela. */
export const PageCallout: React.FC<{ badge: string; title: string; desc: string; delay?: number }> = ({ badge, title, desc, delay = 22 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 24 });
  return (
    <div
      style={{
        position: "absolute",
        left: "calc(50% + 125px)",
        bottom: 42,
        transform: `translateX(-50%) translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
        opacity: s,
        width: 980,
        background: colors.white,
        borderRadius: radius.lg,
        boxShadow: shadow.float,
        border: `1px solid ${colors.line}`,
        padding: "18px 30px",
        fontFamily: FONT,
        textAlign: "center",
      }}
    >
      <span style={{ display: "inline-block", background: colors.purpleSoft, color: colors.purple, fontWeight: 700, fontSize: 13, padding: "3px 12px", borderRadius: radius.pill, marginBottom: 6, letterSpacing: 0.5 }}>{badge}</span>
      <div style={{ fontSize: 25, fontWeight: 800, color: colors.ink, marginBottom: 3 }}>{title}</div>
      <div style={{ fontSize: 17, color: colors.muted }}>{desc}</div>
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
