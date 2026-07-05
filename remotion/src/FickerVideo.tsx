import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { colors } from "./theme";

// Beats abstratos
import { Scene01Opening } from "./scenes/Scene01Opening";
import { Scene02Intro } from "./scenes/Scene02Intro";
import { Scene03Headline } from "./scenes/Scene03Headline";
import { Scene13Keyword2 } from "./scenes/Scene13Keyword2";
import { Scene15Outro } from "./scenes/Scene15Outro";
// Câmera contínua pelo painel (pan/zoom sem cortes) + walkthrough pelas telas reais
import { SceneDashboardTour } from "./scenes/SceneDashboardTour";
import { SceneEntradas } from "./scenes/SceneEntradas";
import { SceneTransacao } from "./scenes/SceneTransacao";
import { SceneAnalisesFull } from "./scenes/SceneAnalisesFull";
import { SceneCartoesPage } from "./scenes/SceneCartoesPage";
import { SceneIntegracoes } from "./scenes/SceneIntegracoes";
import { SceneWhatsappEntrada } from "./scenes/SceneWhatsappEntrada";
import { SceneObjetivosPage } from "./scenes/SceneObjetivosPage";
import { SceneTetoGastos } from "./scenes/SceneTetoGastos";
import { SceneLGPD } from "./scenes/SceneLGPD";

type SceneDef = { Comp: React.FC; d: number };

// Roteiro (~1:35 @30fps): abertura → câmera contínua detalhando o painel → telas reais.
const SCENES: SceneDef[] = [
  { Comp: Scene01Opening, d: 150 }, //  Abertura (logo + nome + tagline)
  { Comp: Scene02Intro, d: 110 }, //  "Conheça o Ficker"
  { Comp: Scene03Headline, d: 100 }, //  Headline
  { Comp: SceneDashboardTour, d: 600 }, //  Painel + câmera contínua (Início, Ações, Saldo, Teto, Objetivos, Cartões)
  { Comp: SceneEntradas, d: 235 }, //  Entradas (tabela)
  { Comp: SceneTransacao, d: 240 }, //  Adicionar transação
  { Comp: SceneAnalisesFull, d: 275 }, //  Análises
  { Comp: SceneCartoesPage, d: 210 }, //  Meus cartões (página)
  { Comp: SceneIntegracoes, d: 290 }, //  Integrações (WhatsApp + QR)
  { Comp: SceneWhatsappEntrada, d: 320 }, //  Lançar gastos pelo WhatsApp (chat do bot)
  { Comp: SceneObjetivosPage, d: 210 }, //  Objetivos (página)
  { Comp: SceneTetoGastos, d: 235 }, //  Teto de gastos (página)
  { Comp: SceneLGPD, d: 310 }, //  LGPD / seus dados
  { Comp: Scene13Keyword2, d: 100 }, //  "Fim do mês sem surpresas"
  { Comp: Scene15Outro, d: 180 }, //  Encerramento + CTA
];

const TRANSITION = 18;

export const FICKER_DURATION =
  SCENES.reduce((acc, s) => acc + s.d, 0) - (SCENES.length - 1) * TRANSITION;

export const FickerVideo: React.FC = () => {
  const children: React.ReactNode[] = [];

  SCENES.forEach((s, i) => {
    if (i > 0) {
      children.push(
        <TransitionSeries.Transition
          key={`t-${i}`}
          timing={linearTiming({ durationInFrames: TRANSITION })}
          presentation={fade()}
        />
      );
    }
    children.push(
      <TransitionSeries.Sequence key={`s-${i}`} durationInFrames={s.d}>
        <s.Comp />
      </TransitionSeries.Sequence>
    );
  });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream }}>
      <TransitionSeries>{children}</TransitionSeries>
    </AbsoluteFill>
  );
};
