import MainLayout from "@/components/layout/MainLayout";
import {
  Button,
  Card,
  Flex,
  Form,
  Input,
  InputNumber,
  message,
  Typography,
} from "antd";
import { useNavigate, useParams } from "react-router-dom";
import {
  useUpdateInventoryMutation,
  useGetInventoryQuery,
} from "@/redux/api/inventory-api";
import type { UpdateInventoryParams } from "@/interfaces/inventory";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useEffect } from "react";

export function EditInventory() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: inventoryData, isLoading } = useGetInventoryQuery(id!);
  const [updateInventory, { isLoading: isUpdating }] =
    useUpdateInventoryMutation();
  const [form] = Form.useForm();

  const onFinish = async (values: UpdateInventoryParams) => {
    try {
      await updateInventory({
        id: id!,
        data: {
          ...values,
          id: id!,
        },
      }).unwrap();
      message.success("Inventory updated successfully!");
      navigate("/inventories");
    } catch (error) {
      message.error("Failed to update inventory");
    }
  };

  useEffect(() => {
    if (inventoryData?.data) {
      form.setFieldsValue(inventoryData.data);
    }
  }, [inventoryData?.data, form]);

  if (isLoading) {
    return (
      <MainLayout>
        <Flex justify="center" align="center" style={{ height: "60vh" }}>
          <Typography.Text>Loading...</Typography.Text>
        </Flex>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Flex vertical gap={20}>
        <Flex align="center" gap={10}>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate("/inventories")}
          >
            Back to Inventory
          </Button>
          <Typography.Title level={2}>Edit Inventory</Typography.Title>
        </Flex>

        <Card title="Edit Inventory" style={{ width: 600 }}>
          <Form form={form} layout="vertical" onFinish={onFinish}>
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

            <Form.Item
              name="reserved_quantity"
              label="Reserved Quantity"
              rules={[
                { required: true, message: "Please input reserved quantity!" },
                {
                  type: "number",
                  min: 0,
                  message: "Reserved quantity must be positive!",
                },
              ]}
            >
              <InputNumber
                placeholder="Enter reserved quantity"
                style={{ width: "100%" }}
                min={0}
              />
            </Form.Item>

            <Form.Item>
              <Flex gap={10}>
                <Button type="primary" htmlType="submit" loading={isUpdating}>
                  Update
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
