import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { WhatsAppOutlined, CheckCircleFilled, CheckOutlined, ShoppingOutlined, SendOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { GradientBackground } from "../components/GradientBackground";
import { TextReveal } from "../components/TextReveal";
import { FickerMark } from "../components/Logo";
import { colors, radius, shadow } from "../theme";
import { FONT } from "../fonts";

// Paleta do WhatsApp (para o mockup do chat).
const WA = {
  green: "#25D366",
  header: "#075E54",
  headerText: "#FFFFFF",
  wallpaper: "#E9E2DA",
  bubbleIn: "#FFFFFF",
  bubbleOut: "#DCF8C6",
  tick: "#4FC3F7",
};

// Marcos de tempo da conversa (frames @30fps).
const INTRO_AT = 12;
const TYPE_START = 42;
const TYPE_END = 94;
const USER_SENT_AT = 100;
const TYPING_START = 108;
const BOT_REPLY_AT = 156;
const CHIP_AT = 212;

const USER_MSG = "Gastei 89,90 no mercado hoje";

/** Bolha do chat com "pop-in" (escala + fade + leve subida). */
const Bubble: React.FC<{ appearAt: number; side: "in" | "out"; children: React.ReactNode }> = ({ appearAt, side, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < appearAt) return null;
  const pop = spring({ frame: frame - appearAt, fps, config: { damping: 16, mass: 0.7 }, durationInFrames: 16 });
  const isOut = side === "out";
  return (
    <div style={{ display: "flex", justifyContent: isOut ? "flex-end" : "flex-start" }}>
      <div
        style={{
          maxWidth: "82%",
          background: isOut ? WA.bubbleOut : WA.bubbleIn,
          color: colors.ink,
          borderRadius: 14,
          [isOut ? "borderTopRightRadius" : "borderTopLeftRadius"]: 4,
          padding: "10px 12px 8px",
          boxShadow: "0 1px 1px rgba(17,20,45,0.10)",
          fontSize: 17,
          lineHeight: 1.35,
          opacity: pop,
          transform: `scale(${interpolate(pop, [0, 1], [0.85, 1])}) translateY(${interpolate(pop, [0, 1], [8, 0])}px)`,
          transformOrigin: isOut ? "bottom right" : "bottom left",
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Horário + duplo-check da mensagem enviada. */
const Meta: React.FC<{ time: string; ticks?: boolean }> = ({ time, ticks }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4, marginTop: 3, fontSize: 12, color: colors.muted }}>
    <span>{time}</span>
    {ticks && (
      <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
        <path d="M1 6.5L4.5 10L11 2.5" stroke={WA.tick} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 6.5L9.5 10L16 2.5" stroke={WA.tick} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )}
  </div>
);

/** Indicador "digitando" (três pontos pulsando). */
const TypingDots: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", justifyContent: "flex-start" }}>
      <div style={{ background: WA.bubbleIn, borderRadius: 14, borderTopLeftRadius: 4, padding: "12px 14px", display: "flex", gap: 5, boxShadow: "0 1px 1px rgba(17,20,45,0.10)" }}>
        {[0, 1, 2].map((i) => {
          const o = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin((frame / 5) - i * 0.9));
          return <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: colors.muted, opacity: o }} />;
        })}
      </div>
    </div>
  );
};

const InfoRow: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0" }}>
    <span style={{ color: colors.muted, fontSize: 15 }}>{label}</span>
    <span style={{ fontWeight: 700, fontSize: 15, color: colors.ink }}>{children}</span>
  </div>
);

const Bullet: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames: 20 });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: s, transform: `translateX(${interpolate(s, [0, 1], [-18, 0])}px)` }}>
      <div style={{ width: 34, height: 34, borderRadius: "50%", background: colors.successBg, color: colors.success, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <CheckOutlined style={{ fontSize: 16 }} />
      </div>
      <span style={{ fontSize: 22, color: colors.ink, fontWeight: 600 }}>{text}</span>
    </div>
  );
};

/**
 * Cena — Lançar dados pelo WhatsApp.
 * Mockup de celular com o chat do bot do Ficker: o usuário manda um gasto em
 * linguagem natural, o bot "digita" e responde com o card de confirmação do
 * lançamento registrado no sistema.
 */
export const SceneWhatsappEntrada: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // entrada do celular
  const phoneIn = spring({ frame: frame - 4, fps, config: { damping: 18, mass: 0.9 }, durationInFrames: 30 });
  const phoneY = interpolate(phoneIn, [0, 1], [60, 0]);

  // digitação do texto do usuário no input
  const typedLen = Math.floor(interpolate(frame, [TYPE_START, TYPE_END], [0, USER_MSG.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const typing = frame >= TYPE_START && frame < USER_SENT_AT;
  const typedText = frame >= USER_SENT_AT ? "" : USER_MSG.slice(0, typedLen);
  const caret = typing && frame % 16 < 8;

  // status do header: online / digitando…
  const botTyping = frame >= TYPING_START && frame < BOT_REPLY_AT;

  // "tap" no botão enviar
  const sendPress = interpolate(frame, [USER_SENT_AT - 6, USER_SENT_AT, USER_SENT_AT + 8], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // chip de saldo atualizado
  const chip = spring({ frame: frame - CHIP_AT, fps, config: { damping: 16 }, durationInFrames: 18 });

  return (
    <AbsoluteFill>
      <GradientBackground tint="lavender" />

      <AbsoluteFill style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 80, padding: "0 110px" }}>
        {/* Coluna esquerda — descrição da funcionalidade */}
        <div style={{ flex: 1, maxWidth: 640, fontFamily: FONT }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#FFFFFF", border: `1px solid ${colors.line}`, borderRadius: radius.pill, padding: "8px 18px", boxShadow: shadow.card, marginBottom: 26 }}>
            <span style={{ width: 30, height: 30, borderRadius: "50%", background: WA.green, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>
              <WhatsAppOutlined />
            </span>
            <span style={{ fontWeight: 700, fontSize: 17, color: colors.ink }}>Integração WhatsApp</span>
          </div>

          <TextReveal
            text={"Lance seus gastos pelo WhatsApp"}
            startAt={6}
            stagger={4}
            style={{ justifyContent: "flex-start", fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.05, color: colors.ink, letterSpacing: -1.2, textAlign: "left" }}
            wordStyle={(i, total) => (i >= total - 1 ? { color: WA.green } : {})}
          />

          <p style={{ fontSize: 24, color: colors.muted, lineHeight: 1.45, margin: "22px 0 34px", maxWidth: 560 }}>
            Mande uma mensagem em linguagem natural. O Ficker entende, categoriza e registra na hora — sem abrir o app.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Bullet text="Escreva do seu jeito, sem formulário" delay={40} />
            <Bullet text="Categoria detectada automaticamente" delay={54} />
            <Bullet text="Saldo do mês atualizado na hora" delay={68} />
          </div>
        </div>

        {/* Coluna direita — mockup de celular com o chat */}
        <div style={{ opacity: phoneIn, transform: `translateY(${phoneY}px)` }}>
          <div
            style={{
              width: 420,
              height: 858,
              background: "#0C0C0E",
              borderRadius: 56,
              padding: 13,
              boxShadow: shadow.float,
              position: "relative",
            }}
          >
            {/* notch */}
            <div style={{ position: "absolute", top: 22, left: "50%", transform: "translateX(-50%)", width: 150, height: 30, background: "#0C0C0E", borderRadius: 20, zIndex: 5 }} />

            {/* tela */}
            <div style={{ width: "100%", height: "100%", borderRadius: 44, overflow: "hidden", display: "flex", flexDirection: "column", background: WA.wallpaper, fontFamily: FONT }}>
              {/* header do WhatsApp */}
              <div style={{ background: WA.header, color: WA.headerText, padding: "50px 16px 12px", display: "flex", alignItems: "center", gap: 12 }}>
                <ArrowLeftOutlined style={{ fontSize: 18, opacity: 0.9 }} />
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                  <FickerMark size={34} />
                </div>
                <div style={{ flex: 1, lineHeight: 1.2 }}>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>Ficker</div>
                  <div style={{ fontSize: 13, opacity: 0.85 }}>{botTyping ? "digitando…" : "online"}</div>
                </div>
              </div>

              {/* conversa */}
              <div style={{ flex: 1, padding: "16px 12px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 10, overflow: "hidden" }}>
                <Bubble appearAt={INTRO_AT} side="in">
                  Oi, John! Me manda seus gastos e receitas por aqui que eu registro pra você.
                  <Meta time="09:41" />
                </Bubble>

                <Bubble appearAt={USER_SENT_AT} side="out">
                  {USER_MSG}
                  <Meta time="09:41" ticks />
                </Bubble>

                {botTyping && <TypingDots />}

                <Bubble appearAt={BOT_REPLY_AT} side="in">
                  <div style={{ fontWeight: 700, marginBottom: 8 }}>Prontinho! Lançamento registrado:</div>
                  <div style={{ background: "#F7F7F5", borderRadius: 12, padding: "12px 14px", border: `1px solid ${colors.line}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <CheckCircleFilled style={{ color: colors.success, fontSize: 20 }} />
                      <span style={{ fontWeight: 800, fontSize: 16, color: colors.ink }}>Despesa registrada</span>
                    </div>
                    <InfoRow label="Descrição">Mercado</InfoRow>
                    <InfoRow label="Categoria">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: colors.successBg, color: colors.success, padding: "3px 10px", borderRadius: radius.pill, fontSize: 13, fontWeight: 700 }}>
                        <ShoppingOutlined /> Alimentação
                      </span>
                    </InfoRow>
                    <InfoRow label="Data">Hoje</InfoRow>
                    <div style={{ borderTop: `1px dashed ${colors.line}`, margin: "8px 0 6px" }} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ color: colors.muted, fontSize: 15 }}>Valor</span>
                      <span style={{ fontWeight: 800, fontSize: 18, color: colors.danger }}>- R$ 89,90</span>
                    </div>
                  </div>
                  <Meta time="09:41" />
                </Bubble>

                {/* chip flutuante: saldo atualizado */}
                {frame >= CHIP_AT && (
                  <div style={{ display: "flex", justifyContent: "center", opacity: chip, transform: `translateY(${interpolate(chip, [0, 1], [10, 0])}px)` }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: colors.purple, color: "#fff", borderRadius: radius.pill, padding: "8px 16px", fontSize: 14, fontWeight: 700, boxShadow: shadow.soft }}>
                      <CheckOutlined /> Saldo do mês atualizado
                    </div>
                  </div>
                )}
              </div>

              {/* input bar */}
              <div style={{ background: WA.wallpaper, padding: "8px 12px 20px", display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ flex: 1, background: "#fff", borderRadius: radius.pill, padding: "12px 18px", fontSize: 16, color: typedText ? colors.ink : colors.muted, display: "flex", alignItems: "center", minHeight: 46, boxShadow: "0 1px 2px rgba(17,20,45,0.06)" }}>
                  {typedText || "Mensagem"}
                  {caret && <span style={{ marginLeft: 1, width: 2, height: 20, background: colors.ink, display: "inline-block" }} />}
                </div>
                <div style={{ width: 50, height: 50, borderRadius: "50%", background: WA.green, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, transform: `scale(${1 - sendPress * 0.12})` }}>
                  <SendOutlined />
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
