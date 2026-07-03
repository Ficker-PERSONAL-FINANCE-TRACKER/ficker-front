import React from "react";
import { AbsoluteFill } from "remotion";
import { Progress, Tag, Button } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, GlobalOutlined, SafetyOutlined, CarOutlined } from "@ant-design/icons";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { PrimaryBtn, PageReveal } from "../components/PageBits";
import { HeadlineBeat } from "../components/HeadlineBeat";
import { colors, radius, shadow } from "../theme";
import { FONT } from "../fonts";

const brl = (v: number) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const GOALS = [
  { name: "Viagem à Europa", icon: <GlobalOutlined />, color: colors.purple, saved: 10200, total: 15000, prazo: "Dez 2026", mensal: 800 },
  { name: "Reserva de emergência", icon: <SafetyOutlined />, color: colors.success, saved: 5040, total: 12000, prazo: "Jun 2027", mensal: 700 },
  { name: "Carro novo", icon: <CarOutlined />, color: "#FF754C", saved: 15000, total: 60000, prazo: "Dez 2027", mensal: 1200 },
];

const GoalCard: React.FC<{ g: (typeof GOALS)[number] }> = ({ g }) => {
  const percent = Math.round((g.saved / g.total) * 100);
  return (
    <div style={{ background: colors.white, borderRadius: radius.md, boxShadow: shadow.card, border: `1px solid ${colors.line}`, padding: 26, fontFamily: FONT }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: `${g.color}18`, color: g.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{g.icon}</div>
          <div>
            <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: colors.ink }}>{g.name}</h3>
            <Tag color="purple" style={{ marginTop: 4, fontWeight: 600 }}>Meta até {g.prazo}</Tag>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4, color: colors.muted }}>
          <Button type="text" size="small" icon={<EditOutlined />} />
          <Button type="text" size="small" icon={<DeleteOutlined />} />
        </div>
      </div>
      <div style={{ fontSize: 16, color: colors.muted, marginBottom: 10 }}>
        <strong style={{ color: colors.ink }}>{brl(g.saved)}</strong> de {brl(g.total)}
      </div>
      <Progress percent={percent} strokeColor={g.color} trailColor="#F0F0F5" strokeWidth={11} format={(p) => <span style={{ fontWeight: 700, color: colors.ink }}>{p}%</span>} />
      <div style={{ marginTop: 12, background: "#F7F6FC", borderRadius: 10, padding: "10px 14px", fontSize: 14, color: colors.muted }}>
        Guarde <strong style={{ color: colors.purple }}>{brl(g.mensal)}/mês</strong> para chegar lá no prazo.
      </div>
    </div>
  );
};

/** Tela Objetivos — metas com progresso e recomendação de aporte. */
export const SceneObjetivosPage: React.FC = () => (
  <AbsoluteFill>
    <AntdProviders>
      <RealShell
        pathname="/objectives"
        title="Objetivos"
        headerRight={<PrimaryBtn label="Novo objetivo" icon={<PlusOutlined />} />}
      >
        <PageReveal>
          <div style={{ padding: "6px 30px 0", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {GOALS.map((g) => (
              <GoalCard key={g.name} g={g} />
            ))}
          </div>
        </PageReveal>
      </RealShell>
      <HeadlineBeat title="Transforme sonhos em metas" subtitle="Defina objetivos, acompanhe o progresso e veja quanto guardar por mês." accentFrom={2} />
    </AntdProviders>
  </AbsoluteFill>
);
