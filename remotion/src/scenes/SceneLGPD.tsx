import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DownloadOutlined, DeleteOutlined, MoreOutlined, SafetyOutlined } from "@ant-design/icons";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { RealDashboardBody } from "../components/RealDashboardBody";
import { HeadlineBeat } from "../components/HeadlineBeat";
import { Cursor } from "../components/Cursor";
import { colors, radius, shadow } from "../theme";
import { FONT } from "../fonts";

/**
 * Cena — LGPD / seus dados: menu do usuário (Exportar Dados / Excluir conta).
 * O componente do usuário fica no MESMO lugar do app real — no rodapé da sidebar
 * (canto inferior esquerdo) — e a câmera dá um zoom nessa área para destacá-lo.
 */
export const SceneLGPD: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const bgIn = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 24 });
  const dim = interpolate(frame, [6, 26], [0, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // zoom da câmera em direção ao canto inferior esquerdo (rodapé da sidebar)
  const zoom = interpolate(frame, [0, 140], [1, 1.16], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.ease) });

  // a demo começa após o beat de headline se dissolver (~frame 132)
  // âncora do componente do usuário: rodapé da sidebar (canto inferior esquerdo)
  const cardIn = spring({ frame: frame - 132, fps, config: { damping: 18, mass: 0.8 }, durationInFrames: 22 });

  // cursor desce até os 3 pontinhos (⋮) no rodapé da sidebar
  const cx = interpolate(frame, [140, 172], [width * 0.42, 486], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = interpolate(frame, [140, 172], [700, 958], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const press = interpolate(frame, [174, 182, 194], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dropIn = spring({ frame: frame - 186, fps, config: { damping: 15, mass: 0.7 }, durationInFrames: 20 });
  const calloutIn = spring({ frame: frame - 200, fps, config: { damping: 200 }, durationInFrames: 24 });

  // pulso do anel de destaque ao redor do card do usuário
  const pulse = 0.5 + 0.5 * Math.sin(frame / 7);

  const dropRow = (icon: React.ReactNode, label: string, danger?: boolean) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: radius.sm, fontSize: 19, color: danger ? colors.danger : colors.ink, fontWeight: 600 }}>
      {icon} {label}
    </div>
  );

  return (
    <AbsoluteFill style={{ background: "#f8f9fa", overflow: "hidden" }}>
      <AntdProviders>
        {/* dashboard real ao fundo, desfocado + com zoom em direção ao rodapé da sidebar */}
        <div style={{ width: "100%", height: "100%", filter: "blur(4px)", opacity: bgIn, transform: `scale(${zoom})`, transformOrigin: "6% 94%" }}>
          <RealShell>
            <RealDashboardBody />
          </RealShell>
        </div>
        <AbsoluteFill style={{ background: "#11142D", opacity: dim }} />
        {/* holofote (spotlight) iluminando o rodapé da sidebar */}
        <AbsoluteFill style={{ background: "radial-gradient(620px 460px at 300px 970px, rgba(108,93,211,0.20), rgba(0,0,0,0) 68%)", mixBlendMode: "screen", opacity: bgIn }} />

        {/* componente do usuário — ancorado no rodapé da sidebar (canto inferior esquerdo) */}
        <div style={{ position: "absolute", left: 56, bottom: 64, width: 470, fontFamily: FONT }}>
          {/* dropdown abre para CIMA (placement topRight), como no app real */}
          <div
            style={{
              position: "absolute",
              bottom: "calc(100% + 12px)",
              right: 0,
              width: 300,
              background: colors.white,
              borderRadius: radius.md,
              boxShadow: shadow.float,
              border: `1px solid ${colors.line}`,
              padding: 8,
              transformOrigin: "bottom right",
              transform: `scale(${dropIn})`,
              opacity: dropIn,
            }}
          >
            {dropRow(<DownloadOutlined style={{ color: colors.purple }} />, "Exportar Dados")}
            <div style={{ height: 1, background: colors.line, margin: "2px 8px" }} />
            {dropRow(<DeleteOutlined />, "Excluir conta", true)}
          </div>

          {/* card do usuário (réplica do rodapé do CustomMenu) com anel de destaque */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: colors.white,
              borderRadius: radius.md,
              boxShadow: `${shadow.float}, 0 0 0 ${2 + pulse * 3}px rgba(108,93,211,${0.10 + pulse * 0.22})`,
              padding: "18px 22px",
              transformOrigin: "left bottom",
              transform: `scale(${interpolate(cardIn, [0, 1], [0.9, 1])})`,
              opacity: cardIn,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: colors.purple, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 21 }}>J</div>
              <span style={{ fontSize: 21, fontWeight: 700, color: colors.ink }}>John Amorim</span>
            </div>
            <MoreOutlined style={{ fontSize: 26, color: colors.purple, transform: `scale(${1 - press * 0.18})` }} />
          </div>
        </div>

        {/* callout LGPD (mesmo estilo), à direita do componente do usuário */}
        <div
          style={{
            position: "absolute",
            left: 620,
            bottom: 96,
            width: 1160,
            background: colors.white,
            borderRadius: radius.lg,
            boxShadow: shadow.float,
            padding: "34px 40px",
            fontFamily: FONT,
            opacity: calloutIn,
            transform: `translateY(${interpolate(calloutIn, [0, 1], [30, 0])}px)`,
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: colors.successBg, color: colors.success, fontWeight: 700, fontSize: 17, padding: "6px 16px", borderRadius: radius.pill, marginBottom: 18 }}>
            <SafetyOutlined /> SEUS DADOS · LGPD
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, color: colors.ink, lineHeight: 1.1, marginBottom: 16 }}>
            Você é dono dos seus dados
          </div>
          <div style={{ fontSize: 22, color: colors.muted, lineHeight: 1.5 }}>
            Exporte <strong style={{ color: colors.ink }}>tudo</strong> — transações, cartões e objetivos — em um clique, ou <strong style={{ color: colors.ink }}>exclua sua conta</strong> quando quiser. Transparência e controle garantidos pela <strong style={{ color: colors.ink }}>LGPD</strong>.
          </div>
        </div>

        <Cursor x={cx} y={cy} press={press} />

        <HeadlineBeat title="Você é dono dos seus dados" subtitle="Exporte tudo ou exclua sua conta quando quiser — transparência e controle garantidos pela LGPD." accentFrom={4} />
      </AntdProviders>
    </AbsoluteFill>
  );
};
