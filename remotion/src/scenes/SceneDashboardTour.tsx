import React from "react";
import { AbsoluteFill } from "remotion";
import { InfoCircleOutlined } from "@ant-design/icons";
import { AntdProviders } from "../components/AntdProviders";
import { RealShell } from "../components/RealShell";
import { RealDashboardBody } from "../components/RealDashboardBody";
import { PeriodLabel, FilterBtn } from "../components/PageBits";
import { DashboardTour, TourStep } from "../components/DashboardTour";
import { colors } from "../theme";

const STEPS: TourStep[] = [
  { tour: "acoes", badge: "AÇÕES RÁPIDAS", title: "Registre em um toque", desc: "Adicione entrada, saída ou cartão direto do painel — sem trocar de tela." },
  { tour: "saldo", badge: "SALDO", title: "Seu saldo e a visão geral", desc: "Acompanhe o saldo atual e a evolução das suas movimentações." },
  { tour: "teto", badge: "TETO DE GASTOS", title: "Planejado x real, em tempo real", desc: "A barra fica verde, amarela ou vermelha conforme você se aproxima do limite." },
  { tour: "objetivos", badge: "OBJETIVOS", title: "Metas com progresso visual", desc: "Viagem, reserva, carro — veja quanto já conquistou em cada objetivo." },
  { tour: "cartoes", badge: "MEUS CARTÕES", title: "Cartões e faturas num só lugar", desc: "Veja a fatura, o vencimento e registre compras sem sair do app." },
];

const STARTS = [26, 142, 258, 374, 490];

/**
 * Painel inicial com os COMPONENTES REAIS do sistema + a "motion" do onboarding real:
 * um tour com holofote (spotlight) e balão que caminha pelos cards do painel.
 */
export const SceneDashboardTour: React.FC = () => (
  <AbsoluteFill style={{ background: colors.bg }}>
    <AntdProviders>
      <DashboardTour steps={STEPS} starts={STARTS} endAt={600}>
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
      </DashboardTour>
    </AntdProviders>
  </AbsoluteFill>
);
