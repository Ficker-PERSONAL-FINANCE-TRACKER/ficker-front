import React from "react";
import { AreaChart, Area, ResponsiveContainer, YAxis } from "recharts";
import { Button } from "antd";
import {
  PlusCircleOutlined,
  MinusCircleOutlined,
  CreditCardOutlined,
  WalletOutlined,
  TagOutlined,
  LineChartOutlined,
  RocketOutlined,
  EyeInvisibleOutlined,
} from "@ant-design/icons";
import MyCategoriesList from "@/components/MyCategoriesList";
import LastTransactionsList from "@/components/LastTransactionsList";
import { ProgressRing } from "./ProgressRing";
import { colors, radius, shadow } from "../theme";
import { FONT } from "../fonts";

const brl = (v: number) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const categories = [
  { category_description: "Compras", category_spending: 1120 },
  { category_description: "Moradia", category_spending: 900 },
  { category_description: "Alimentação", category_spending: 740 },
  { category_description: "Transporte", category_spending: 505 },
  { category_description: "Lazer", category_spending: 220 },
];
const transactions = [
  { id: 1, transaction_description: "Salário", category_description: "Salário", date: new Date("2026-07-05"), type_id: 1, transaction_value: 6000 },
  { id: 2, transaction_description: "Supermercado", category_description: "Alimentação", date: new Date("2026-07-24"), type_id: 2, transaction_value: 320 },
  { id: 3, transaction_description: "Freelance", category_description: "Renda Extra", date: new Date("2026-07-18"), type_id: 1, transaction_value: 1200 },
  { id: 4, transaction_description: "Fatura Nubank", category_description: "Cartões", date: new Date("2026-07-15"), type_id: 2, transaction_value: 1240, is_invoice_payment: true },
];
const balanceSeries = [1200, 1500, 1350, 1900, 2400, 2200, 2800, 3300, 3200, 3800, 4200, 4820].map((total, i) => ({ name: String(i), total }));
const objetivos = [
  { name: "Viagem", percent: 68, color: colors.purple },
  { name: "Reserva", percent: 42, color: colors.success },
  { name: "Carro novo", percent: 25, color: "#FF754C" },
];

const PLANNED = 4300;
const REAL = 2800;
const PCT = Math.round((REAL / PLANNED) * 100);

const card: React.CSSProperties = {
  background: colors.white,
  borderRadius: radius.md,
  boxShadow: shadow.card,
  border: `1px solid ${colors.line}`,
  fontFamily: FONT,
};
const cardLabel: React.CSSProperties = { fontSize: 13, color: colors.muted, display: "flex", alignItems: "center", gap: 6, marginBottom: 4 };
const bigVal: React.CSSProperties = { fontSize: 28, fontWeight: 700, color: colors.ink };

const QuickAction: React.FC<{ icon: React.ReactNode; label: string; color: string; bg: string }> = ({ icon, label, color, bg }) => (
  <div style={{ flex: 1, background: bg, borderRadius: radius.sm, padding: "16px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
    <span style={{ fontSize: 24, color }}>{icon}</span>
    <span style={{ color, fontWeight: 600, fontSize: 15 }}>{label}</span>
  </div>
);

/** Corpo do dashboard, espelhando a estrutura do /resume real. */
export const RealDashboardBody: React.FC = () => {
  return (
    <div style={{ padding: "0 30px 30px", fontFamily: FONT }}>
      {/* Linha 1 */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, alignItems: "start" }}>
        {/* Col 1 — Ações rápidas + Saldo */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ ...card, padding: "16px 20px" }}>
            <p style={{ ...cardLabel, marginTop: 0 }}>Ações rápidas</p>
            <div style={{ display: "flex", gap: 12 }}>
              <QuickAction icon={<PlusCircleOutlined />} label="Entrada" color={colors.success} bg="#E6F7EF" />
              <QuickAction icon={<MinusCircleOutlined />} label="Saída" color={colors.danger} bg="#FFEBE6" />
              <QuickAction icon={<CreditCardOutlined />} label="Cartões" color={colors.purple} bg="#E2E2FB" />
            </div>
          </div>

          <div style={{ ...card, padding: "24px 28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={cardLabel}><WalletOutlined style={{ fontSize: 12 }} /> Saldo</p>
                <p style={{ ...bigVal, fontSize: 30 }}>{brl(4820)}</p>
              </div>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#F4F5F7", display: "flex", alignItems: "center", justifyContent: "center", color: colors.muted, fontSize: 18 }}>
                <EyeInvisibleOutlined />
              </div>
            </div>
            <h3 style={{ ...cardLabel, margin: "18px 0 6px", fontWeight: 600 }}>Visão geral</h3>
            <div style={{ height: 60, overflow: "hidden" }}>
              {/* tamanho fixo (sem ResponsiveContainer) p/ não "tremer" quando o painel recebe zoom */}
              <AreaChart width={460} height={60} data={balanceSeries}>
                <defs>
                  <linearGradient id="dashSaldo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.purple} stopOpacity={0.15} />
                    <stop offset="95%" stopColor={colors.purple} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <YAxis hide domain={["dataMin", "dataMax"]} />
                <Area type="monotone" dataKey="total" stroke={colors.purple} strokeWidth={2} fill="url(#dashSaldo)" isAnimationActive={false} dot={false} />
              </AreaChart>
            </div>
          </div>
        </div>

        {/* Col 2 — Teto + Objetivos */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ ...card, padding: "20px 24px" }}>
            <p style={cardLabel}><TagOutlined style={{ color: colors.purple, fontSize: 12 }} /> Teto de gastos</p>
            <p style={bigVal}>{brl(PLANNED)}</p>
            <p style={{ ...cardLabel, marginTop: 14 }}><LineChartOutlined style={{ color: colors.purple, fontSize: 12 }} /> Gasto real</p>
            <p style={{ ...bigVal, marginBottom: 14 }}>{brl(REAL)}</p>
            <div style={{ width: "100%", height: 10, background: "#f0f0f5", borderRadius: 5, overflow: "hidden", marginBottom: 6 }}>
              <div style={{ width: `${PCT}%`, height: "100%", background: colors.success, borderRadius: 5 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 600 }}>
              <span style={{ color: colors.success }}>{PCT}%</span>
              <span style={{ color: colors.muted }}>Restam {brl(PLANNED - REAL)}</span>
            </div>
          </div>

          <div style={{ ...card, padding: "24px 28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ ...cardLabel, margin: 0 }}><RocketOutlined style={{ color: colors.purple, fontSize: 12 }} /> Objetivos</h3>
              <span style={{ color: colors.purple, fontSize: 13, fontWeight: 600 }}>Ver todos</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              {objetivos.map((o) => (
                <div key={o.name} style={{ textAlign: "center" }}>
                  <ProgressRing percent={o.percent} size={72} stroke={6} color={o.color} startAt={0} duration={1} />
                  <div style={{ marginTop: 8, fontSize: 11, fontWeight: 600, color: colors.ink }}>{o.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Col 3 — Meus cartões */}
        <div style={{ ...card, padding: "16px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <p style={{ ...cardLabel, marginBottom: 0 }}>Meus cartões</p>
            <div style={{ textAlign: "right", color: colors.muted, fontSize: 11, fontWeight: 600, lineHeight: 1.4 }}>
              <div>1 fatura acumulada em aberto</div>
              <div style={{ fontWeight: 500 }}>1 fatura do mês em aberto</div>
            </div>
          </div>
          <p style={{ ...bigVal, margin: "8px 0 16px" }}>{brl(1240)}</p>
          {/* cartão */}
          <div style={{ position: "relative", borderRadius: 12, padding: "18px 22px", color: "#fff", background: "linear-gradient(135deg, #1a1f71 0%, #0056b3 100%)", aspectRatio: "1.7 / 1", display: "flex", flexDirection: "column", justifyContent: "space-between", overflow: "hidden", boxShadow: "0 12px 28px rgba(0,0,0,0.2)" }}>
            <div style={{ position: "absolute", top: "-20%", right: "-15%", width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 1 }}>
              <div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>Fatura do período</div>
                <div style={{ fontSize: 22, fontWeight: 700 }}>{brl(1240)}</div>
              </div>
              <img src="/visa.png" alt="Visa" width={40} height={24} style={{ objectFit: "contain" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 1 }}>
              <div style={{ fontSize: 13, letterSpacing: 2, color: "rgba(255,255,255,0.9)" }}>**** **** **** ****</div>
              <div style={{ fontSize: 12, fontWeight: 600 }}>15/08</div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 6, margin: "16px 0" }}>
            <div style={{ width: 24, height: 6, borderRadius: 3, background: colors.purple }} />
            <div style={{ width: 6, height: 6, borderRadius: 3, background: "#E4E4EB" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Button type="dashed" block style={{ borderRadius: 12, height: 44, color: colors.muted, fontWeight: 500 }}>Nova transação</Button>
            <Button type="dashed" block style={{ borderRadius: 12, height: 44, color: colors.muted, fontWeight: 500 }}>Pagar fatura</Button>
          </div>
        </div>
      </div>

      {/* Linha 2 — Categorias / Transações (componentes reais) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 24 }}>
        <MyCategoriesList categories={categories as any} />
        <LastTransactionsList transactions={transactions as any} />
      </div>
    </div>
  );
};
