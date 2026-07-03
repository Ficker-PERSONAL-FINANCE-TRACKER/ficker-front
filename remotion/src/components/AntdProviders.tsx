import React from "react";
import { ConfigProvider } from "antd";
import ptBR from "antd/locale/pt_BR";
import { StyleProvider } from "@ant-design/cssinjs";
import { MotionConfig } from "framer-motion";
import { colors } from "../theme";
import { FONT } from "../fonts";

/**
 * Providers da UI real do Ficker (antd + cssinjs) para o render do Remotion.
 * Injeta os estilos do antd e aplica o tema (roxo + Manrope).
 * MotionConfig força as animações do framer-motion (ex.: alerta da sidebar) a
 * durarem 0 → renderizam já no estado final, sem "tremer" entre frames.
 */
export const AntdProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <StyleProvider hashPriority="high">
    <ConfigProvider
      locale={ptBR}
      theme={{ token: { colorPrimary: colors.purple, fontFamily: FONT, fontSize: 16 }, hashed: false }}
    >
      <MotionConfig transition={{ duration: 0 }} reducedMotion="always">
        {children}
      </MotionConfig>
    </ConfigProvider>
  </StyleProvider>
);
