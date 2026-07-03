import React from "react";
import { AbsoluteFill } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { TextReveal } from "../components/TextReveal";
import { colors } from "../theme";
import { FONT } from "../fonts";

/** Cena 2 — Título de apresentação: "Conheça o Ficker". */
export const Scene02Intro: React.FC = () => {
  const baseStyle: React.CSSProperties = {
    fontFamily: FONT,
    fontWeight: 800,
    fontSize: 96,
    lineHeight: 1.05,
    color: colors.ink,
    textAlign: "center",
    letterSpacing: -1.5,
  };

  return (
    <AbsoluteFill>
      <GradientBackground tint="white" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <TextReveal
          text={"Conheça o Ficker"}
          startAt={6}
          stagger={6}
          style={baseStyle}
          wordStyle={(i, total) => (i === total - 1 ? { color: colors.purple } : {})}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
