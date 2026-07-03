import React from "react";
import CustomMenu from "@/components/CustomMenu";
import { colors } from "../theme";
import { FONT } from "../fonts";

/**
 * Casca REAL do app: usa o CustomMenu de verdade (sidebar com logo, menu, alerta
 * e perfil do usuário) + header configurável. Deve ficar dentro de <AntdProviders>.
 * `pathname` define o item ativo no menu (via shim de usePathname).
 */
export const RealShell: React.FC<{
  pathname?: string;
  user?: { name: string };
  balance?: { real_spending: number; planned_spending: number };
  title?: string;
  subtitle?: string;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}> = ({
  pathname = "/",
  user = { name: "John Amorim" },
  balance = { real_spending: 2800, planned_spending: 4300 },
  title = "Olá, John Amorim!",
  subtitle,
  headerRight,
  children,
}) => {
  // define a rota ativa antes do CustomMenu renderizar (lido pelo shim usePathname)
  (globalThis as any).__fickerPath = pathname;

  return (
    <div style={{ display: "flex", flexDirection: "row", height: "100%", background: colors.bg, fontFamily: FONT }}>
      {/* sidebar real com uma leve sombra à direita para separar do fundo */}
      <div style={{ position: "relative", zIndex: 3, boxShadow: "8px 0 28px rgba(17,20,45,0.05)" }}>
        <CustomMenu balance={balance} user={user} />
      </div>
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 30px 14px",
            gap: 20,
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: colors.ink }}>{title}</h2>
            {subtitle && <p style={{ margin: "4px 0 0", fontSize: 14, color: colors.muted, maxWidth: 620 }}>{subtitle}</p>}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>{headerRight}</div>
        </div>
        <div style={{ flex: 1, overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
};
