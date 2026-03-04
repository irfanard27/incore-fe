import { Layout } from "antd";
import type { ReactNode } from "react";

interface BlankLayoutProps {
  children: ReactNode;
}

export function BlankLayout(props: BlankLayoutProps) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Layout.Content>{props.children}</Layout.Content>
    </Layout>
  );
}
