/**
 * Shim de `use-media-antd-query` para o render do Remotion.
 *
 * O hook original decide o breakpoint a partir do tamanho REAL da janela do
 * navegador (window.matchMedia). Dentro do Remotion isso é um problema: a
 * composição tem largura fixa de 1920px, mas a janela do Studio (ou qualquer
 * janela mais estreita) faz os componentes reais — em especial o CustomMenu —
 * "responderem" para tablet/mobile no meio da cena (sidebar colapsando, grids
 * quebrando), como se a responsividade estivesse bugada.
 *
 * Aqui fixamos o breakpoint em "xxl" (≥1600px), que é o correto para os 1920px
 * da composição, garantindo o layout desktop de forma determinística — igual no
 * preview e no render final.
 */
export type ColSize = "xs" | "sm" | "md" | "lg" | "xl" | "xxl";

export const MediaQueryEnum = {
  xs: { maxWidth: 575, matchMedia: "(max-width: 575px)" },
  sm: { minWidth: 576, maxWidth: 767, matchMedia: "(min-width: 576px) and (max-width: 767px)" },
  md: { minWidth: 768, maxWidth: 991, matchMedia: "(min-width: 768px) and (max-width: 991px)" },
  lg: { minWidth: 992, maxWidth: 1199, matchMedia: "(min-width: 992px) and (max-width: 1199px)" },
  xl: { minWidth: 1200, maxWidth: 1599, matchMedia: "(min-width: 1200px) and (max-width: 1599px)" },
  xxl: { minWidth: 1600, matchMedia: "(min-width: 1600px)" },
} as const;

export const getScreenClassName = (): ColSize => "xxl";

const useMediaQuery = (): ColSize => "xxl";

export default useMediaQuery;
