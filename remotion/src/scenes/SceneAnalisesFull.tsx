import React from "react";
import { AbsoluteFill } from "remotion";
import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import { RiseOutlined, FallOutlined, CalendarOutlined, WalletOutlined } from "@ant-design/icons";
import PlannedSpendingByRealSpendingChartContainer from "@/components/PlannedSpendingByRealSppendingChartContainer";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { PeriodLabel, FilterBtn, PageCallout, PageReveal } from "../components/PageBits";
import { colors, radius, shadow } from "../theme";
import { FONT } from "../fonts";

const brl = (v: number) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const monthly = [
  { mes: "Mar", saldo: 1200, gastoReal: 800, credito: 300 },
  { mes: "Abr", saldo: 1800, gastoReal: 1400, credito: 500 },
  { mes: "Mai", saldo: 2400, gastoReal: 1900, credito: 700 },
  { mes: "Jun", saldo: 3200, gastoReal: 2600, credito: 900 },
  { mes: "Jul", saldo: 4060, gastoReal: 3140, credito: 1240 },
];
const planned = [
  { name: "Abr", planejado: 3000, real: 2600, saldo: 400 },
  { name: "Mai", planejado: 3200, real: 3300, saldo: -100 },
  { name: "Jun", planejado: 3400, real: 2900, saldo: 500 },
  { name: "Jul", planejado: 4300, real: 3140, saldo: 1160 },
];
const CC = { saldo: "#6C5DD3", gastoReal: "#FF754C", credito: "#87E344" };

const METRICS = [
  { icon: <RiseOutlined />, label: "Entradas no período", value: 7200, color: colors.success, desc: "Tudo o que entrou no caixa no período filtrado." },
  { icon: <FallOutlined />, label: "Gasto real no período", value: 3140, color: colors.danger, desc: "Saídas que realmente afetaram o saldo." },
  { icon: <CalendarOutlined />, label: "Planejado no período", value: 4300, color: colors.purple, desc: "Meta de gasto considerada para o recorte atual." },
  { icon: <WalletOutlined />, label: "Saldo líquido", value: 4060, color: colors.ink, desc: "Entradas do período menos o gasto real do mesmo recorte." },
];

const card: React.CSSProperties = { background: colors.white, borderRadius: radius.md, boxShadow: shadow.card, border: `1px solid ${colors.line}`, fontFamily: FONT };

const EvolutionChart: React.FC = () => (
  <ComposedChart width={700} height={240} data={monthly}>
    <defs>
      <linearGradient id="anEvo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor={CC.saldo} stopOpacity={0.12} />
        <stop offset="95%" stopColor={CC.saldo} stopOpacity={0} />
      </linearGradient>
    </defs>
    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f0f0f0" />
    <XAxis dataKey="mes" axisLine={false} tickLine={false} tick={{ fill: colors.muted, fontSize: 13 }} />
    <YAxis hide />
    <Area type="monotone" dataKey="saldo" stroke={CC.saldo} strokeWidth={3} fill="url(#anEvo)" isAnimationActive={false} dot={{ r: 3, fill: CC.saldo, strokeWidth: 0 }} />
    <Line type="monotone" dataKey="gastoReal" stroke={CC.gastoReal} strokeWidth={2.5} isAnimationActive={false} dot={{ r: 3, fill: CC.gastoReal, strokeWidth: 0 }} />
    <Line type="monotone" dataKey="credito" stroke={CC.credito} strokeWidth={2.5} isAnimationActive={false} dot={{ r: 3, fill: CC.credito, strokeWidth: 0 }} />
  </ComposedChart>
);

/** Tela Análises — resumo do período + gráficos reais. */
export const SceneAnalisesFull: React.FC = () => (
  <AbsoluteFill>
    <AntdProviders>
      <RealShell pathname="/analysis" title="Análises" headerRight={<><PeriodLabel /><FilterBtn /></>}>
        <PageReveal>
          <div style={{ padding: "6px 30px 0", fontFamily: FONT }}>
            {/* tabs */}
            <div style={{ ...card, display: "inline-flex", gap: 8, padding: 6, marginBottom: 20 }}>
              <div style={{ padding: "10px 22px", borderRadius: 10, background: colors.purple, color: "#fff", fontWeight: 700, fontSize: 16 }}>Resumo geral</div>
              <div style={{ padding: "10px 22px", borderRadius: 10, color: colors.muted, fontWeight: 600, fontSize: 16 }}>Cartões de crédito</div>
            </div>

            {/* métricas */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 20 }}>
              {METRICS.map((m) => (
                <div key={m.label} style={{ ...card, padding: "22px 24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: `${m.color}14`, color: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{m.icon}</div>
                    <span style={{ fontSize: 15, color: colors.muted, fontWeight: 600 }}>{m.label}</span>
                  </div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: m.color === colors.ink ? colors.ink : m.color, marginBottom: 8 }}>{brl(m.value)}</div>
                  <div style={{ fontSize: 13, color: colors.muted, lineHeight: 1.35 }}>{m.desc}</div>
                </div>
              ))}
            </div>

            {/* gráficos */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <PlannedSpendingByRealSpendingChartContainer data={planned} />
              <div style={{ ...card, padding: "20px 24px" }}>
                <h4 style={{ margin: "0 0 8px", fontSize: 18, color: colors.ink }}>Evolução financeira no período</h4>
                <div style={{ overflow: "hidden" }}><EvolutionChart /></div>
              </div>
            </div>
          </div>
        </PageReveal>
      </RealShell>
      <PageCallout badge="ANÁLISES" title="Enxergue sua saúde financeira" desc="Resumo do período, planejado × real e a evolução — em gráficos claros." />
    </AntdProviders>
  </AbsoluteFill>
);
