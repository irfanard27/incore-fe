import MainLayout from "@/components/layout/MainLayout";
import { Button, Card, Flex, Form, Input, InputNumber, message } from "antd";
import { useNavigate } from "react-router-dom";
import { useCreateInventoryMutation } from "@/redux/api/inventory-api";
import type { CreateInventoryParams } from "@/interfaces/inventory";

export function CreateInventory() {
  const navigate = useNavigate();
  const [createInventory, { isLoading }] = useCreateInventoryMutation();

  const onFinish = async (values: CreateInventoryParams) => {
    try {
      await createInventory(values).unwrap();
      message.success("Inventory created successfully!");
      navigate("/inventories");
    } catch (error) {
      message.error("Failed to create inventory");
    }
  };

  return (
    <MainLayout>
      <Flex align="center" justify="center">
        <Card title="Create Inventory" style={{ width: 600 }}>
          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item
              name="name"
              label="Name"
              rules={[
                { required: true, message: "Please input inventory name!" },
              ]}
            >
              <Input placeholder="Enter inventory name" />
            </Form.Item>

            <Form.Item
              name="sku"
              label="SKU"
              rules={[{ required: true, message: "Please input SKU!" }]}
            >
              <Input placeholder="Enter SKU" />
            </Form.Item>

            <Form.Item
              name="customer"
              label="Customer"
              rules={[
                { required: true, message: "Please input customer name!" },
              ]}
            >
              <Input placeholder="Enter customer name" />
            </Form.Item>

            <Form.Item
              name="price"
              label="Price"
              rules={[
                { required: true, message: "Please input price!" },
                { type: "number", min: 0, message: "Price must be positive!" },
              ]}
            >
              <InputNumber
                placeholder="Enter price"
                style={{ width: "100%" }}
                min={0}
                precision={2}
              />
            </Form.Item>

            <Form.Item
              name="quantity"
              label="Quantity"
              rules={[
                { required: true, message: "Please input quantity!" },
                {
                  type: "number",
                  min: 0,
                  message: "Quantity must be positive!",
                },
              ]}
            >
              <InputNumber
                placeholder="Enter quantity"
                style={{ width: "100%" }}
                min={0}
              />
            </Form.Item>

            <Form.Item>
              <Flex gap={10}>
                <Button type="primary" htmlType="submit" loading={isLoading}>
                  Submit
                </Button>
                <Button onClick={() => navigate("/inventories")}>Cancel</Button>
              </Flex>
            </Form.Item>
          </Form>
        </Card>
      </Flex>
    </MainLayout>
  );
}
