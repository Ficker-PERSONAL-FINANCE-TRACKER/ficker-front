import React from "react";
import { AbsoluteFill } from "remotion";
import { EditOutlined, DollarOutlined, StarOutlined } from "@ant-design/icons";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { SearchBox, PrimaryBtn, FilterBtn, PageCallout, PageReveal } from "../components/PageBits";
import { colors, radius } from "../theme";
import { FONT } from "../fonts";

const cell: React.CSSProperties = {
  border: `1px solid ${colors.line}`,
  borderRadius: 14,
  background: colors.white,
  minHeight: 66,
  display: "flex",
  alignItems: "center",
  padding: "0 22px",
  fontSize: 18,
  color: colors.ink,
  fontFamily: FONT,
};
const headerCell: React.CSSProperties = { ...cell, fontWeight: 700, background: "#FBFBFD" };

const CatTag: React.FC<{ label: string; tone: "green" | "blue" }> = ({ label, tone }) => {
  const c = tone === "green" ? { fg: "#00875A", bg: "#E6F7EF", icon: <DollarOutlined /> } : { fg: "#00B0FF", bg: "#E6F7FF", icon: <StarOutlined /> };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: c.bg, color: c.fg, padding: "6px 14px", borderRadius: radius.pill, fontWeight: 600, fontSize: 16 }}>
      {c.icon} {label}
    </span>
  );
};

const ROWS = [
  { desc: "Salário", date: "02/07/2026", cat: "Salário", tone: "green" as const, value: "R$ 6.000,00" },
  { desc: "Freelance", date: "18/06/2026", cat: "Renda Extra", tone: "blue" as const, value: "R$ 1.200,00" },
  { desc: "Salário", date: "02/06/2026", cat: "Salário", tone: "green" as const, value: "R$ 6.000,00" },
];

const GRID = "130px 1.5fr 1.1fr 1.35fr 1.05fr";

/** Tela Entradas — tabela real de receitas. */
export const SceneEntradas: React.FC = () => (
  <AbsoluteFill>
    <AntdProviders>
      <RealShell
        pathname="/EnterTransaction"
        title="Entradas"
        headerRight={<><SearchBox w={300} /><PrimaryBtn label="Nova entrada" /><FilterBtn /></>}
      >
        <PageReveal>
          <div style={{ padding: "6px 30px 0", fontFamily: FONT }}>
            <div style={{ display: "grid", gridTemplateColumns: GRID, gap: 16, marginBottom: 16 }}>
              <div style={headerCell}>Editar</div>
              <div style={headerCell}>Descrição ↑</div>
              <div style={headerCell}>Data ↓</div>
              <div style={headerCell}>Categoria ↑</div>
              <div style={headerCell}>Valor ↑</div>
            </div>
            {ROWS.map((r, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: GRID, gap: 16, marginBottom: 16 }}>
                <div style={{ ...cell, justifyContent: "center" }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, border: `1px solid ${colors.line}`, display: "flex", alignItems: "center", justifyContent: "center", color: colors.ink }}>
                    <EditOutlined style={{ fontSize: 18 }} />
                  </div>
                </div>
                <div style={cell}>{r.desc}</div>
                <div style={cell}>{r.date}</div>
                <div style={cell}><CatTag label={r.cat} tone={r.tone} /></div>
                <div style={{ ...cell, color: "#00875A", fontWeight: 600, justifyContent: "center" }}>{r.value}</div>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8, marginTop: 6 }}>
              <span style={{ color: colors.muted, fontSize: 22 }}>‹</span>
              <div style={{ width: 34, height: 34, borderRadius: 8, border: `1px solid ${colors.purple}`, color: colors.purple, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>1</div>
              <span style={{ color: colors.muted, fontSize: 22 }}>›</span>
            </div>
          </div>
        </PageReveal>
      </RealShell>
      <PageCallout badge="ENTRADAS" title="Suas receitas, organizadas" desc="Busque, ordene, filtre e edite cada entrada — e adicione novas em segundos." />
    </AntdProviders>
  </AbsoluteFill>
);
