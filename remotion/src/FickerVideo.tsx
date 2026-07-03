import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { colors } from "./theme";

// Beats abstratos
import { Scene01Opening } from "./scenes/Scene01Opening";
import { Scene03Headline } from "./scenes/Scene03Headline";
import { Scene13Keyword2 } from "./scenes/Scene13Keyword2";
import { Scene15Outro } from "./scenes/Scene15Outro";
// Telas reais (walkthrough do app, cada tela idêntica ao sistema)
import { SceneHome } from "./scenes/SceneHome";
import { SceneEntradas } from "./scenes/SceneEntradas";
import { SceneTransacao } from "./scenes/SceneTransacao";
import { SceneAnalisesFull } from "./scenes/SceneAnalisesFull";
import { SceneCartoesPage } from "./scenes/SceneCartoesPage";
import { SceneIntegracoes } from "./scenes/SceneIntegracoes";
import { SceneObjetivosPage } from "./scenes/SceneObjetivosPage";
import { SceneTetoGastos } from "./scenes/SceneTetoGastos";
import { SceneLGPD } from "./scenes/SceneLGPD";

type SceneDef = { Comp: React.FC; d: number };

// Roteiro (~1:33 @30fps): walkthrough pelas telas reais do Ficker.
const SCENES: SceneDef[] = [
  { Comp: Scene01Opening, d: 80 }, //  Abertura
  { Comp: Scene03Headline, d: 105 }, //  Headline
  { Comp: SceneHome, d: 270 }, //  Início (painel real)
  { Comp: SceneEntradas, d: 265 }, //  Entradas (tabela)
  { Comp: SceneTransacao, d: 275 }, //  Adicionar transação (modal)
  { Comp: SceneAnalisesFull, d: 300 }, //  Análises (tabs + métricas + gráficos)
  { Comp: SceneCartoesPage, d: 255 }, //  Meus cartões
  { Comp: SceneIntegracoes, d: 310 }, //  Integrações (WhatsApp + QR)
  { Comp: SceneObjetivosPage, d: 255 }, //  Objetivos
  { Comp: SceneTetoGastos, d: 270 }, //  Teto de gastos
  { Comp: SceneLGPD, d: 335 }, //  LGPD / seus dados
  { Comp: Scene13Keyword2, d: 110 }, //  "Fim do mês sem surpresas"
  { Comp: Scene15Outro, d: 185 }, //  Encerramento + CTA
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
