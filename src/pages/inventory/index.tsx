import MainLayout from "@/components/layout/MainLayout";
import { Button, Flex, Typography } from "antd";
import InventoryList from "./components/InventoryList";

export default function Inventory() {
  return (
    <MainLayout>
      <Flex vertical gap={20}>
        <Flex justify="space-between" align="center" style={{ width: "100%" }}>
          <Typography.Title level={2}>Inventory</Typography.Title>

          <Button type="primary" href="/inventories/create">
            Create Inventory
          </Button>
        </Flex>

        <InventoryList />
      </Flex>
    </MainLayout>
  );
}
