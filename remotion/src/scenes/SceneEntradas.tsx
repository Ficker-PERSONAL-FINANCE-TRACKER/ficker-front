import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { EntradasTable } from "../components/EntradasTable";
import { GradientBackground } from "../components/GradientBackground";
import { TextReveal } from "../components/TextReveal";
import { SearchBox, PrimaryBtn, FilterBtn, PageReveal } from "../components/PageBits";
import { Cursor } from "../components/Cursor";
import { colors } from "../theme";
import { FONT } from "../fonts";

/**
 * Tela Entradas. Abre com um "beat" de headline em tela cheia — no mesmo visual da
 * cena 'Do "cadê meu dinheiro?" ao controle total.' — que dissolve na tabela real de
 * receitas, onde o cursor clica em "Nova entrada" (levando ao modal da cena seguinte).
 */
export const SceneEntradas: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();

  // headline em tela cheia -> dissolve para revelar a tabela
  const introOut = interpolate(frame, [82, 110], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // cursor: sobe até o botão "Nova entrada" (topo direito) e clica
  const cx = interpolate(frame, [118, 172], [width * 0.5, 1690], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = interpolate(frame, [118, 172], [560, 42], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const press = interpolate(frame, [176, 186, 208], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const headlineStyle: React.CSSProperties = {
    fontFamily: FONT,
    fontWeight: 800,
    fontSize: 88,
    lineHeight: 1.08,
    color: colors.ink,
    textAlign: "center",
    letterSpacing: -1.5,
  };

  return (
    <AbsoluteFill>
      <AntdProviders>
        {/* tela Entradas real ao fundo */}
        <RealShell
          pathname="/EnterTransaction"
          title="Entradas"
          headerRight={<><SearchBox w={300} /><PrimaryBtn label="Nova entrada" /><FilterBtn /></>}
        >
          <PageReveal>
            <EntradasTable />
          </PageReveal>
        </RealShell>

        <Cursor x={cx} y={cy} press={press} />

        {/* beat de headline em tela cheia (mesma cena do "Do cadê...") */}
        {introOut > 0.001 && (
          <AbsoluteFill style={{ opacity: introOut, zIndex: 70 }}>
            <GradientBackground tint="white" />
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
              <TextReveal text={"Do “cadê meu salário?”"} startAt={6} stagger={5} style={headlineStyle} />
              <TextReveal
                text={"ao registro fácil de gastos."}
                startAt={28}
                stagger={5}
                style={headlineStyle}
                wordStyle={(i) => (i >= 3 ? { color: colors.purple } : {})}
              />
            </AbsoluteFill>
          </AbsoluteFill>
        )}
      </AntdProviders>
    </AbsoluteFill>
  );
};
