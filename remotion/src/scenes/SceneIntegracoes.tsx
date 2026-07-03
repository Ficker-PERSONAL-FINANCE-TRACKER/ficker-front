import React from "react";
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Button } from "antd";
import { SendOutlined, WhatsAppOutlined } from "@ant-design/icons";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { PageReveal } from "../components/PageBits";
import { HeadlineBeat } from "../components/HeadlineBeat";
import { Cursor } from "../components/Cursor";
import { colors, radius, shadow } from "../theme";
import { FONT } from "../fonts";

const IntegrationCard: React.FC<{ icon: React.ReactNode; bg: string; title: string; desc: string; highlight?: boolean }> = ({ icon, bg, title, desc, highlight }) => (
  <div style={{ flex: 1, background: colors.white, borderRadius: 16, border: `1px solid ${highlight ? colors.purple : colors.line}`, boxShadow: shadow.card, padding: 24, fontFamily: FONT }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
      <div style={{ width: 48, height: 48, borderRadius: 12, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: "#fff" }}>{icon}</div>
      <h4 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: colors.ink }}>{title}</h4>
    </div>
    <p style={{ color: colors.muted, fontSize: 15, minHeight: 66, margin: "0 0 16px", lineHeight: 1.4 }}>{desc}</p>
    <div style={{ display: "flex", justifyContent: "flex-end" }}>
      <Button style={{ borderRadius: 8, height: 40, fontWeight: 500 }}>Ver detalhes</Button>
    </div>
  </div>
);

/** Tela Integrações — cards (Telegram/WhatsApp) + modal de vínculo com QR Code. */
export const SceneIntegracoes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // a demo do modal começa após o beat de headline se dissolver (~frame 132)
  const cx = interpolate(frame, [134, 162], [width * 0.85, 1148], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = interpolate(frame, [134, 162], [820, 330], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const press = interpolate(frame, [162, 170, 180], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dim = interpolate(frame, [168, 184], [0, 0.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const modalIn = spring({ frame: frame - 172, fps, config: { damping: 18, mass: 0.8 }, durationInFrames: 22 });

  return (
    <AbsoluteFill>
      <AntdProviders>
        <RealShell pathname="/integrations" title="Integrações">
          <PageReveal>
            <div style={{ padding: "6px 30px 0", display: "flex", gap: 24, maxWidth: 980 }}>
              <IntegrationCard icon={<SendOutlined />} bg="#6C5DD3" title="Telegram" desc="Receba notificações, registre transações e consulte seu saldo pelo bot do Telegram." />
              <IntegrationCard icon={<WhatsAppOutlined />} bg="#25D366" title="WhatsApp" desc="Receba notificações e controle suas finanças pelo WhatsApp com facilidade." highlight />
            </div>
          </PageReveal>
        </RealShell>

        {/* modal WhatsApp — backdrop acima da sidebar (sidebar por baixo, como no app real) */}
        <AbsoluteFill style={{ background: "#11142D", opacity: dim, pointerEvents: "none", zIndex: 40 }} />
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", zIndex: 50 }}>
          <div style={{ width: 520, background: colors.white, borderRadius: radius.lg, boxShadow: shadow.float, opacity: modalIn, transform: `scale(${interpolate(modalIn, [0, 1], [0.92, 1])})`, fontFamily: FONT, overflow: "hidden" }}>
            <div style={{ padding: "20px 26px", borderBottom: `1px solid ${colors.line}`, fontSize: 20, fontWeight: 800, color: colors.ink }}>Vincular conta no WhatsApp</div>
            <div style={{ padding: "24px 26px", textAlign: "center" }}>
              <div style={{ fontSize: 16, color: colors.ink, marginBottom: 18 }}>Escaneie o QR Code abaixo ou abra o chat direto para vincular sua conta.</div>
              <div style={{ display: "inline-block", padding: 12, borderRadius: 12, border: `1px solid ${colors.line}`, marginBottom: 18 }}>
                <img src={staticFile("whatsapp-qr.png")} alt="QR" style={{ width: 210, height: 210, display: "block" }} />
              </div>
              <div>
                <Button type="primary" size="large" icon={<WhatsAppOutlined />} style={{ borderRadius: 10, background: "#25D366", borderColor: "#25D366", height: 50, fontWeight: 700, padding: "0 30px" }}>
                  Abrir no WhatsApp
                </Button>
              </div>
              <div style={{ textAlign: "left", background: "#F9F9F9", borderRadius: 12, padding: 16, marginTop: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8, color: colors.ink }}>Próximos passos no bot:</div>
                <ul style={{ margin: 0, paddingLeft: 20, color: colors.muted, fontSize: 14, lineHeight: 1.7 }}>
                  <li>Envie a mensagem inicial</li>
                  <li>Informe seu e-mail cadastrado</li>
                  <li>Digite o código de verificação recebido</li>
                </ul>
              </div>
            </div>
          </div>
        </AbsoluteFill>

        <Cursor x={cx} y={cy} press={press} />

        <HeadlineBeat title="Seu financeiro no WhatsApp e Telegram" subtitle="Registre transações, consulte o saldo e receba alertas direto no seu mensageiro." accentFrom={3} />
      </AntdProviders>
    </AbsoluteFill>
  );
};
