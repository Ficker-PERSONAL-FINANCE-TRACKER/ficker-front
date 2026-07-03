import React from "react";
import { AbsoluteFill } from "remotion";
import { Button } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { SearchBox, PrimaryBtn, FilterBtn, PageReveal } from "../components/PageBits";
import { HeadlineBeat } from "../components/HeadlineBeat";
import { colors, radius, shadow } from "../theme";
import { FONT } from "../fonts";

const brl = (v: number) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const CARDS = [
  { name: "Nubank", grad: "linear-gradient(135deg, #6C5DD3 0%, #8E82EF 100%)", flag: "/mastercard.png", fatura: 1240, venc: "15/08" },
  { name: "Inter", grad: "linear-gradient(135deg, #1a1f71 0%, #0056b3 100%)", flag: "/visa.png", fatura: 890, venc: "12/08" },
  { name: "Itaú", grad: "linear-gradient(135deg, #2d3e50 0%, #4c5c6e 100%)", flag: "/elo.png", fatura: 430, venc: "20/08" },
];

const CardVisual: React.FC<{ c: (typeof CARDS)[number] }> = ({ c }) => (
  <div style={{ width: 420, height: 250, borderRadius: 18, background: c.grad, color: "#fff", padding: "24px 28px", position: "relative", overflow: "hidden", boxShadow: shadow.float, display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: FONT }}>
    <div style={{ position: "absolute", top: "-18%", right: "-12%", width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 1 }}>
      <div>
        <div style={{ fontSize: 15, color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>{c.name}</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 10 }}>Fatura</div>
        <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.5 }}>{brl(c.fatura)}</div>
      </div>
      <img src={c.flag} alt="flag" width={48} height={30} style={{ objectFit: "contain" }} />
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 1 }}>
      <div style={{ fontSize: 17, letterSpacing: 3, color: "rgba(255,255,255,0.9)" }}>**** **** ****</div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>Vencimento</div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>{c.venc}</div>
      </div>
    </div>
  </div>
);

/** Tela Meus cartões — cartões reais com fatura e vencimento. */
export const SceneCartoesPage: React.FC = () => (
  <AbsoluteFill>
    <AntdProviders>
      <RealShell
        pathname="/cards"
        title="Meus cartões"
        headerRight={<><SearchBox w={280} /><PrimaryBtn label="Novo Cartão" /><FilterBtn /></>}
      >
        <PageReveal>
          <div style={{ padding: "6px 30px 0", fontFamily: FONT }}>
            <Button icon={<EyeOutlined />} style={{ borderRadius: 12, height: 42, marginBottom: 26, color: colors.purple, borderColor: colors.line, fontWeight: 500 }}>
              Mostrar cartões ocultos
            </Button>
            <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
              {CARDS.map((c) => (
                <CardVisual key={c.name} c={c} />
              ))}
            </div>
          </div>
        </PageReveal>
      </RealShell>
      <HeadlineBeat title="Todos os cartões num só lugar" subtitle="Acompanhe fatura, vencimento e gastos de cada cartão — e registre compras." accentFrom={3} />
    </AntdProviders>
  </AbsoluteFill>
);
