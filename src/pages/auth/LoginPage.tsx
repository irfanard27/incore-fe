import { BlankLayout } from "@/components/layout/BlankLayout";
import { Button, Card, Form, Input, Typography, Space, message } from "antd";
import { useLoginMutation } from "@/redux/api/auth-api";
import { Link } from "react-router-dom";

const { Title } = Typography;

const LoginPage = () => {
  const [form] = Form.useForm();
  const [loginMutation, { isLoading }] = useLoginMutation();

  form.setFieldsValue({
    email: "dev@mail.com",
    password: "test1234",
  });

  const onFinish = async (values: any) => {
    try {
      await loginMutation(values).unwrap();

      message.success("Login successful!", 1.5, () =>
        window.location.replace("/"),
      );

      // TODO: Navigate to dashboard or redirect user
    } catch (error) {
      message.error("Login failed. Please check your credentials.");
    }
  };

  return (
    <BlankLayout>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          padding: "20px",
        }}
      >
        <Card style={{ width: "100%", maxWidth: 400 }}>
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <Title level={2}>Sign in to your account</Title>
          </div>

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
          >
            <Form.Item
              label="Email address"
              name="email"
              rules={[
                { required: true, message: "Please input your email!" },
                { type: "email", message: "Please enter a valid email!" },
              ]}
            >
              <Input placeholder="Enter your email" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Please input your password!" },
              ]}
            >
              <Input.Password placeholder="Enter your password" />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={isLoading}
              >
                Sign in
              </Button>
            </Form.Item>

            <div style={{ textAlign: "center" }}>
              <Space>
                <span>Don't have an account?</span>
                <Link to="/auth/register">Sign up</Link>
              </Space>
            </div>
          </Form>
        </Card>
      </div>
    </BlankLayout>
  );
};

export default LoginPage;
