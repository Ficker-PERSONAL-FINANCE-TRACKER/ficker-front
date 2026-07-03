import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { GradientBackground } from "./GradientBackground";
import { TextReveal } from "./TextReveal";
import { colors } from "../theme";
import { FONT } from "../fonts";

/**
 * "Beat" de headline em tela cheia (mesmo visual da cena 'Do "cadê meu dinheiro?"
 * ao controle total.'): fundo gradiente + título e subtítulo revelados palavra a
 * palavra, que se dissolve para revelar o conteúdo da tela por baixo.
 *
 * Use como overlay dentro da cena (fica por cima com zIndex alto) e some sozinho.
 */
export const HeadlineBeat: React.FC<{
  title: string;
  subtitle: string;
  /** índice da 1ª palavra do título a ser destacada em roxo (opcional). */
  accentFrom?: number;
  /** janela (em frames) do fade-out do beat. */
  fadeOut?: [number, number];
}> = ({ title, subtitle, accentFrom, fadeOut = [104, 132] }) => {
  const frame = useCurrentFrame();
  const introOut = interpolate(frame, fadeOut, [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (introOut <= 0.001) return null;

  const titleStyle: React.CSSProperties = {
    fontFamily: FONT,
    fontWeight: 800,
    fontSize: 82,
    lineHeight: 1.08,
    color: colors.ink,
    textAlign: "center",
    letterSpacing: -1.5,
  };
  const subtitleStyle: React.CSSProperties = {
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 32,
    lineHeight: 1.4,
    color: colors.muted,
    textAlign: "center",
    maxWidth: 1180,
  };

  const titleWords = title.trim().split(/\s+/).length;
  const subStart = 6 + titleWords * 4;

  return (
    <AbsoluteFill style={{ opacity: introOut, zIndex: 70 }}>
      <GradientBackground tint="white" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 26, padding: "0 140px" }}>
        <TextReveal
          text={title}
          startAt={6}
          stagger={5}
          style={titleStyle}
          wordStyle={accentFrom != null ? (i) => (i >= accentFrom ? { color: colors.purple } : {}) : undefined}
        />
        <TextReveal text={subtitle} startAt={subStart} stagger={2} style={subtitleStyle} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
