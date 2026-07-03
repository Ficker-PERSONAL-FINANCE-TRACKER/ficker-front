# Ficker — Vídeo de apresentação (Remotion)

Motion design de apresentação do **Ficker**, renderizado com [Remotion](https://remotion.dev).
As telas de produto usam **os componentes reais da aplicação** (antd + recharts +
`MyCategoriesList`, `LastTransactionsList`, gráficos, formulários, visual de cartão…), para
ficar idêntico à produção. Os "beats" abstratos (abertura, headline, frase de valor, CTA) são
compostos sob medida.

> Versão **sem locução** — apenas animações. Veja o fim deste arquivo para adicionar narração.

- **Formato:** 1920×1080, 30fps · ~36s · Composição `FickerPromo`

## Como usar (rodar da RAIZ do projeto)

O Remotion está integrado ao app Next para reaproveitar `node_modules`, o alias `@/` e a
pasta `public/`. Use os scripts do `package.json` raiz:

```bash
npm install            # (uma vez) instala app + Remotion
npm run video:studio   # abre o Remotion Studio (preview interativo)
npm run video:render   # renderiza out/ficker-promo.mp4
```

Render de um frame estático (revisar uma cena):

```bash
npx remotion still remotion/src/index.ts FickerPromo out/frame.png --frame=209
```

## Roteiro (~1:33 — walkthrough pelas telas reais)

Cada tela é uma página REAL do app (sidebar `CustomMenu` de verdade com o item correto
ativo + o conteúdo idêntico ao sistema) + um `Callout` explicando.

| # | Cena | Tela real |
|---|------|-----------|
| 1–2 | Abertura + Headline | custom |
| 3 | **Início** (painel) | `RealDashboardBody` (Ações rápidas, Saldo, Teto, Objetivos, Cartões, Categorias, Transações) |
| 4 | **Entradas** | tabela (busca, Nova entrada, Filtrar, paginação) |
| 5 | **Adicionar transação** | modal antd `Form` + `currencyFormatter` real |
| 6 | **Análises** | tabs + 4 métricas + `PlannedSpendingByRealSpendingChart` + evolução |
| 7 | **Meus cartões** | cartões reais (fatura, vencimento, bandeira) |
| 8 | **Integrações** | cards Telegram/WhatsApp + modal com **QR Code** |
| 9 | **Objetivos** | metas com `Progress` + aporte mensal |
| 10 | **Teto de gastos** | cartões de categoria com consumo (verde/amarelo/vermelho) |
| 11 | **LGPD / seus dados** | menu 3 pontinhos (Exportar Dados / Excluir conta) |
| 12–13 | Frase de valor + CTA | custom |

Cada item do menu é destacado corretamente porque o shim de `usePathname` lê
`globalThis.__fickerPath`, definido por `RealShell` (`pathname="/analysis"` etc.).

### Estabilidade (sem "tremor")
Animações de terceiros não sincronizam com os frames do Remotion e causavam tremor. Corrigido:
- **framer-motion** (alerta "Tudo certo"): `MotionConfig transition={{duration:0}}` em `AntdProviders` → estado final imediato.
- **recharts**: gráficos com tamanho fixo (`AreaChart width/height`, sem `ResponsiveContainer`) e `isAnimationActive={false}`.
- **sem zoom por `scale`**: as telas entram só com opacidade/translate (o `transform: scale` animado sobre texto/gráfico era a maior fonte de shimmer).

## Arquitetura da integração

- **`remotion.config.ts`** (raiz): override do webpack que
  1. habilita SCSS (`@remotion/enable-scss`);
  2. cria o alias `@/` → `src/`;
  3. faz *shim* de APIs do Next (`next/image`, `next/link`, `next/navigation`, `next/font/google`) — ver `remotion/shims/`;
  4. copia `public/` para a raiz do bundle (`copy-webpack-plugin`) — os componentes reais usam caminhos absolutos como `/icons/...` e `/logo.png`, que o Remotion serve em `/public/...`.
- **`remotion/src/components/AntdProviders.tsx`**: `StyleProvider` (cssinjs) + `ConfigProvider` (tema roxo + fonte **Manrope**, a mesma do app).

### Notas importantes
- **Animações de terceiros não sincronizam com os frames do Remotion.** Por isso:
  - o `AnimatedNumber` do app (usa `requestAnimationFrame`) é substituído por uma versão frame-síncrona do Remotion;
  - os gráficos recharts são renderizados com `isAnimationActive={false}` (o gráfico de evolução foi replicado localmente com essa flag; o de barras já vinha assim no app). A revelação é feita pelo Remotion.
- **Assets:** vêm de `public/` real (via `copy-webpack-plugin`). Não há duplicação.

## Próximos passos: locução e trilha

1. Coloque os áudios em `public/` (ex.: `public/trilha.mp3`).
2. Em `FickerVideo.tsx`, dentro do `AbsoluteFill`:
   ```tsx
   import { Audio, staticFile } from "remotion";
   <Audio src={staticFile("trilha.mp3")} volume={0.4} />
   ```
3. Para falas por cena, envolva cada `<Audio>` em `<Sequence from={frameInicial}>` (os frames iniciais estão comentados em `FickerVideo.tsx`).
