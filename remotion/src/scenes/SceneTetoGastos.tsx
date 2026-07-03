import React from "react";
import { AbsoluteFill } from "remotion";
import { Progress, Button } from "antd";
import { EditOutlined, RestOutlined, CarOutlined, HomeOutlined, CoffeeOutlined, ShoppingOutlined, ThunderboltOutlined } from "@ant-design/icons";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { PeriodLabel, FilterBtn, PageReveal } from "../components/PageBits";
import { HeadlineBeat } from "../components/HeadlineBeat";
import { colors, radius, shadow } from "../theme";
import { FONT } from "../fonts";

const brl = (v: number) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const barColor = (p: number) => (p >= 90 ? "#FF4D4F" : p >= 70 ? "#FFA940" : "#52C41A");

const CATS = [
  { name: "Alimentação", icon: <RestOutlined />, color: "#FF754C", bg: "#FFEBE6", limit: 1200, spent: 740 },
  { name: "Transporte", icon: <CarOutlined />, color: "#6C5DD3", bg: "#F0EFFF", limit: 600, spent: 505 },
  { name: "Moradia", icon: <HomeOutlined />, color: "#6C5DD3", bg: "#F0EFFF", limit: 2000, spent: 900 },
  { name: "Compras", icon: <ShoppingOutlined />, color: "#FF4D4F", bg: "#FFF1F0", limit: 1000, spent: 1120 },
  { name: "Lazer", icon: <CoffeeOutlined />, color: "#FF754C", bg: "#FFEBE6", limit: 400, spent: 220 },
  { name: "Contas", icon: <ThunderboltOutlined />, color: "#D4A017", bg: "#FFFBE6", limit: 800, spent: 610 },
];

const CatCard: React.FC<{ c: (typeof CATS)[number] }> = ({ c }) => {
  const percent = Math.min(Math.round((c.spent / c.limit) * 100), 100);
  return (
    <div style={{ background: colors.white, borderRadius: radius.md, boxShadow: shadow.card, border: `1px solid ${colors.line}`, padding: 24, fontFamily: FONT }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ width: 52, height: 52, borderRadius: 12, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, color: c.color }}>{c.icon}</div>
          <div>
            <h3 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: colors.ink }}>{c.name}</h3>
            <span style={{ fontSize: 13, color: colors.muted }}>Teto acumulado: {brl(c.limit)}</span>
          </div>
        </div>
        <Button type="text" icon={<EditOutlined />} style={{ color: colors.muted }} />
      </div>
      <div style={{ marginBottom: 8, display: "flex", justifyContent: "space-between", fontSize: 14 }}>
        <span style={{ color: colors.muted }}>Gasto na categoria no filtro</span>
        <span style={{ fontWeight: 600, color: colors.ink }}>{brl(c.spent)}</span>
      </div>
      <Progress percent={percent} strokeColor={barColor(percent)} trailColor="#F0F0F5" showInfo={false} strokeWidth={9} />
      <div style={{ marginTop: 6, textAlign: "right", fontSize: 13, color: colors.muted }}>{percent}% consumido</div>
    </div>
  );
};

/** Tela Teto de gastos — cartões de categoria com limite e consumo. */
export const SceneTetoGastos: React.FC = () => (
  <AbsoluteFill>
    <AntdProviders>
      <RealShell
        pathname="/categories"
        title="Teto de gastos"
        subtitle="O teto total por categoria soma os tetos mensais existentes nos meses cobertos pelo filtro."
        headerRight={<><PeriodLabel /><FilterBtn /></>}
      >
        <PageReveal>
          <div style={{ padding: "6px 30px 0", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {CATS.map((c) => (
              <CatCard key={c.name} c={c} />
            ))}
          </div>
        </PageReveal>
      </RealShell>
      <HeadlineBeat title="Um limite por categoria" subtitle="Defina o teto de cada categoria e veja o consumo — verde, amarelo ou vermelho." accentFrom={2} />
    </AntdProviders>
  </AbsoluteFill>
);
