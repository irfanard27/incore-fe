import MainLayout from "@/components/layout/MainLayout";
import { Button, Flex, Typography } from "antd";
import StockInList from "./components/StockInList";

export default function StockIn() {
  return (
    <MainLayout>
      <Flex vertical gap={20}>
        <Flex justify="space-between" align="center" style={{ width: "100%" }}>
          <Typography.Title level={2}>Stock In</Typography.Title>

          <Button type="primary" href="/stocks-in/create">
            Create Stock In
          </Button>
        </Flex>

        <StockInList />
      </Flex>
    </MainLayout>
  );
}
