import React from "react";
import { AbsoluteFill } from "remotion";
import { RiseOutlined, FallOutlined, CalendarOutlined, WalletOutlined } from "@ant-design/icons";
import PlannedSpendingByRealSpendingChartContainer, { FinanceDataPoint } from "@/components/PlannedSpendingByRealSppendingChartContainer";
import AnalysesByMonthChartContainer, { IAnalysesByMonthChartContainer } from "@/components/AnalysesByMonthChartContainer";
import ExpensesByCategoryChartContainer from "@/components/ExpensesByCategoryChartContainer";
import PaymentMethodUsageChartContainer from "@/components/PaymentMethodUsageChartContainer";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { PeriodLabel, FilterBtn, PageReveal } from "../components/PageBits";
import { HeadlineBeat } from "../components/HeadlineBeat";
import { colors, radius, shadow } from "../theme";
import { FONT } from "../fonts";

const brl = (v: number) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// ----- dados mockados (mesmo formato consumido pelos componentes reais) -----
const plannedVsReal: FinanceDataPoint[] = [
  { name: "Abr", planejado: 3000, real: 2600, saldo: 400 },
  { name: "Mai", planejado: 3200, real: 3300, saldo: -100 },
  { name: "Jun", planejado: 3400, real: 2900, saldo: 500 },
  { name: "Jul", planejado: 4300, real: 3140, saldo: 1160 },
];
const evolucao: IAnalysesByMonthChartContainer[] = [
  { mes: "Mar", saldo: 1200, gastoReal: 800, credito: 300 },
  { mes: "Abr", saldo: 1800, gastoReal: 1400, credito: 500 },
  { mes: "Mai", saldo: 2400, gastoReal: 1900, credito: 700 },
  { mes: "Jun", saldo: 3200, gastoReal: 2600, credito: 900 },
  { mes: "Jul", saldo: 4060, gastoReal: 3140, credito: 1240 },
];
const CAT_COLORS = ["#6C5DD3", "#87E344", "#D822E3", "#17E3B9", "#F4A74B", "#F45252"];
const PM_COLORS = ["#6C5DD3", "#87E344", "#17E3B9", "#F4A74B", "#F45252", "#00B8D9"];
const categorias = [
  { name: "Compras", value: 1120 },
  { name: "Moradia", value: 900 },
  { name: "Alimentação", value: 740 },
  { name: "Transporte", value: 505 },
  { name: "Lazer", value: 220 },
].map((c, i) => ({ ...c, fill: CAT_COLORS[i % CAT_COLORS.length] }));
const metodos = [
  { name: "Pix", value: 2100 },
  { name: "Crédito", value: 1240 },
  { name: "Débito", value: 800 },
  { name: "Dinheiro", value: 300 },
].map((m, i) => ({ ...m, fill: PM_COLORS[i % PM_COLORS.length] }));

const METRICS = [
  { icon: <RiseOutlined />, label: "Entradas no período", value: 7200, color: colors.success, desc: "Tudo o que entrou no caixa no período filtrado." },
  { icon: <FallOutlined />, label: "Gasto real no período", value: 3140, color: colors.danger, desc: "Saídas que realmente afetaram o saldo." },
  { icon: <CalendarOutlined />, label: "Planejado no período", value: 4300, color: colors.purple, desc: "Meta de gasto considerada para o recorte atual." },
  { icon: <WalletOutlined />, label: "Saldo líquido", value: 4060, color: colors.ink, desc: "Entradas do período menos o gasto real do mesmo recorte." },
];

const card: React.CSSProperties = { background: colors.white, borderRadius: radius.md, boxShadow: shadow.card, border: `1px solid ${colors.line}`, fontFamily: FONT };

/** Envolve um container de gráfico real dando-lhe elevação (o container já traz o card branco interno). */
const ChartCell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ borderRadius: radius.md, boxShadow: shadow.card, border: `1px solid ${colors.line}`, overflow: "hidden", fontFamily: FONT }}>
    {children}
  </div>
);

/** Tela Análises — usa os componentes de gráfico REAIS do sistema (com dados mockados). */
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

            {/* gráficos reais */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <ChartCell>
                <PlannedSpendingByRealSpendingChartContainer data={plannedVsReal} />
              </ChartCell>
              <ChartCell>
                <AnalysesByMonthChartContainer title="Evolução financeira no período" data={evolucao} />
              </ChartCell>
              <ChartCell>
                <ExpensesByCategoryChartContainer title="Categorias no período" data={categorias} />
              </ChartCell>
              <ChartCell>
                <PaymentMethodUsageChartContainer title="Métodos de pagamento" data={metodos} />
              </ChartCell>
            </div>
          </div>
        </PageReveal>
      </RealShell>
      <HeadlineBeat title="Enxergue sua saúde financeira" subtitle="Resumo do período, planejado × real e a evolução — em gráficos claros." accentFrom={2} />
    </AntdProviders>
  </AbsoluteFill>
);
