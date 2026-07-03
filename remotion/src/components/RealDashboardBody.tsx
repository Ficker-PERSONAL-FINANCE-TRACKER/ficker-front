import React from "react";
import { AreaChart, Area, YAxis } from "recharts";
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
import styles from "@/app/resume/resume.module.scss";
import { colors } from "../theme";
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
  { name: "Viagem", percent: 68, color: "#6C5DD3" },
  { name: "Reserva", percent: 42, color: "#00875A" },
  { name: "Carro novo", percent: 25, color: "#FF754C" },
];

const PLANNED = 4300;
const REAL = 2800;
const PCT = Math.round((REAL / PLANNED) * 100);

/** Anel de progresso (SVG) idêntico ao usado no painel real. */
const Ring: React.FC<{ percent: number; color: string; label: string }> = ({ percent, color, label }) => {
  const circumference = 2 * Math.PI * 32;
  const offset = circumference - (percent / 100) * circumference;
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ position: "relative", width: 72, height: 72 }}>
        <svg width="72" height="72" viewBox="0 0 72 72">
          <circle cx="36" cy="36" r="32" fill="none" stroke="#F4F5F7" strokeWidth="6" />
          <circle cx="36" cy="36" r="32" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} transform="rotate(-90 36 36)" />
        </svg>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontSize: 14, fontWeight: 700, color: colors.ink }}>{percent}%</div>
      </div>
      <span style={{ display: "block", marginTop: 8, fontSize: 11, fontWeight: 600, color: colors.ink }}>{label}</span>
    </div>
  );
};

/**
 * Corpo do painel inicial — espelha a estrutura e o CSS reais do /resume
 * (classes de `resume.module.scss`): cartões `.balance`, botões de ação em linha, etc.
 */
export const RealDashboardBody: React.FC = () => {
  return (
    <div style={{ padding: "0 30px 30px", fontFamily: FONT }}>
      <div style={{ display: "flex", gap: 24, alignItems: "stretch" }}>
        {/* Col 1 — Ações rápidas + Saldo */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div data-tour="acoes" className={styles.quickActions} style={{ marginBottom: 20 }}>
            <p className={styles.balance_description} style={{ fontSize: 13, color: "#808191", marginBottom: 8, marginTop: 0 }}>Ações rápidas</p>
            <div className={styles.buttonsContainer} style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <div className={styles.actionButton} style={{ background: "#E6F7EF" }}>
                <PlusCircleOutlined style={{ fontSize: 24, color: "#00875A" }} />
                <span style={{ color: "#00875A" }}>Entrada</span>
              </div>
              <div className={styles.actionButton} style={{ background: "#FFEBE6" }}>
                <MinusCircleOutlined style={{ fontSize: 24, color: "#DE350B" }} />
                <span style={{ color: "#DE350B" }}>Saída</span>
              </div>
              <div className={styles.actionButton} style={{ background: "#E2E2FB" }}>
                <CreditCardOutlined style={{ fontSize: 24, color: "#6C5DD3" }} />
                <span style={{ color: "#6C5DD3" }}>Cartões</span>
              </div>
            </div>
          </div>

          <div data-tour="saldo" className={styles.balance} style={{ flex: 1, padding: "24px 32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
              <div>
                <p className={styles.balance_description} style={{ fontSize: 13, marginBottom: 4, display: "flex", alignItems: "center" }}>
                  <WalletOutlined style={{ marginRight: 6, fontSize: 12 }} /> Saldo
                </p>
                <p className={styles.balance_title} style={{ fontSize: 28, fontWeight: 700 }}>{brl(4820)}</p>
              </div>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#F4F5F7", display: "flex", alignItems: "center", justifyContent: "center", color: "#808191", fontSize: 18 }}>
                <EyeInvisibleOutlined />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 className={styles.balance_description} style={{ margin: 0 }}>Visão geral</h3>
            </div>
            <div style={{ width: "100%", marginTop: 10, height: 70, overflow: "hidden" }}>
              {/* tamanho fixo (sem ResponsiveContainer) p/ render determinístico no Remotion */}
              <AreaChart width={460} height={70} data={balanceSeries}>
                <defs>
                  <linearGradient id="dashSaldo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6C5DD3" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#6C5DD3" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <YAxis hide domain={["dataMin", "dataMax"]} />
                <Area type="monotone" dataKey="total" stroke="#6C5DD3" strokeWidth={2} fill="url(#dashSaldo)" isAnimationActive={false} dot={false} />
              </AreaChart>
            </div>
          </div>
        </div>

        {/* Col 2 — Teto + Objetivos */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div data-tour="teto" className={styles.balance} style={{ flex: 1, padding: "20px 24px" }}>
            <div>
              <p className={styles.balance_description} style={{ fontSize: 13, marginBottom: 4, display: "flex", alignItems: "center" }}>
                <TagOutlined style={{ marginRight: 6, fontSize: 12, color: "#6C5DD3" }} /> Teto de gastos
              </p>
              <p className={styles.balance_title} style={{ fontSize: 28, marginBottom: 16 }}>{brl(PLANNED)}</p>
            </div>
            <div style={{ marginTop: 8 }}>
              <p className={styles.balance_description} style={{ fontSize: 13, marginBottom: 4, display: "flex", alignItems: "center" }}>
                <LineChartOutlined style={{ marginRight: 6, fontSize: 12, color: "#6C5DD3" }} /> Gasto real
              </p>
              <p className={styles.balance_title} style={{ fontSize: 28, marginBottom: 16 }}>{brl(REAL)}</p>
              <div style={{ width: "100%", height: 10, background: "#f0f0f5", borderRadius: 5, overflow: "hidden", marginBottom: 8 }}>
                <div style={{ width: `${PCT}%`, height: "100%", background: "#00875A", borderRadius: 5 }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#00875A" }}>{PCT}%</span>
                <span style={{ fontSize: 11, color: "#808191" }}>Restam {brl(PLANNED - REAL)}</span>
              </div>
            </div>
          </div>

          <div data-tour="objetivos" className={styles.balance} style={{ marginTop: 20, padding: "24px 32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 className={styles.balance_description} style={{ margin: 0, display: "flex", alignItems: "center" }}>
                <RocketOutlined style={{ marginRight: 6, fontSize: 12, color: "#6C5DD3" }} /> Objetivos
              </h3>
              <span style={{ color: "#6C5DD3", fontSize: 13, fontWeight: 600 }}>Ver todos</span>
            </div>
            <div style={{ minHeight: 102, display: "flex", justifyContent: "flex-start", alignItems: "center", gap: 18 }}>
              {objetivos.map((o) => (
                <Ring key={o.name} percent={o.percent} color={o.color} label={o.name} />
              ))}
            </div>
          </div>
        </div>

        {/* Col 3 — Meus cartões */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div data-tour="cartoes" className={styles.balance} style={{ flex: 1, padding: "16px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <p className={styles.balance_description} style={{ marginBottom: 0 }}>Meus cartões</p>
              <div style={{ textAlign: "right", color: "#808191", fontSize: 11, fontWeight: 600, lineHeight: 1.4 }}>
                <div>1 fatura acumulada em aberto</div>
                <div style={{ fontWeight: 500 }}>1 fatura do mês em aberto</div>
              </div>
            </div>
            <p className={styles.balance_title} style={{ fontSize: 28, margin: "8px 0 16px" }}>{brl(1240)}</p>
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
              <div style={{ width: 24, height: 6, borderRadius: 3, background: "#6C5DD3" }} />
              <div style={{ width: 6, height: 6, borderRadius: 3, background: "#E4E4EB" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Button type="dashed" block style={{ borderRadius: 12, height: 44, color: "#808191", fontWeight: 500 }}>Nova transação</Button>
              <Button type="dashed" block style={{ borderRadius: 12, height: 44, color: "#808191", fontWeight: 500 }}>Pagar fatura</Button>
            </div>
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
