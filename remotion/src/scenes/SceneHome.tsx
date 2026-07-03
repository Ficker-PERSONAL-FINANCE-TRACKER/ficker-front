import React from "react";
import { AbsoluteFill } from "remotion";
import { InfoCircleOutlined } from "@ant-design/icons";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { RealDashboardBody } from "../components/RealDashboardBody";
import { PeriodLabel, FilterBtn } from "../components/PageBits";
import { colors } from "../theme";

/** Tela inicial — painel real completo. */
export const SceneHome: React.FC = () => (
  <AbsoluteFill>
    <AntdProviders>
      <RealShell
        pathname="/"
        title="Olá, John Amorim!"
        headerRight={
          <>
            <PeriodLabel />
            <FilterBtn />
            <div style={{ width: 42, height: 42, borderRadius: 10, background: "#f4f5f7", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <InfoCircleOutlined style={{ fontSize: 20, color: colors.muted }} />
            </div>
          </>
        }
      >
        <RealDashboardBody />
      </RealShell>
    </AntdProviders>
  </AbsoluteFill>
);
