import MainLayout from "@/components/layout/MainLayout";
import { Button, Flex, Typography } from "antd";
import StockOutList from "./components/StockOutList";

export default function StockOut() {
  return (
    <MainLayout>
      <Flex vertical gap={20}>
        <Flex justify="space-between" align="center" style={{ width: "100%" }}>
          <Typography.Title level={2}>Stock Out</Typography.Title>

          <Button type="primary" href="/stocks-out/create">
            Create Stock Out
          </Button>
        </Flex>

        <StockOutList />
      </Flex>
    </MainLayout>
  );
}
