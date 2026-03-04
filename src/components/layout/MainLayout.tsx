import { Layout, Menu } from "antd";
import type { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout(props: MainLayoutProps) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Layout.Header style={{ background: "#fff" }}>
        <Menu
          mode="horizontal"
          items={[
            {
              label: "Inventory",
              key: "inventory",
              onClick: () => window.location.replace("/inventories"),
            },
            {
              label: "Stock In",
              key: "stock-in",
              onClick: () => window.location.replace("/stocks-in"),
            },
            {
              label: "Stock Out",
              key: "stock-out",
              onClick: () => window.location.replace("/stocks-out"),
            },
          ]}
        />
      </Layout.Header>
      <Layout.Content style={{ padding: 20 }}>{props.children}</Layout.Content>
    </Layout>
  );
}
