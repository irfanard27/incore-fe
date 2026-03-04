import LoginPage from "@/pages/auth/LoginPage";
import DashboardPage from "@/pages/dashboard";
import Inventory from "@/pages/inventory";
import { CreateInventory } from "@/pages/inventory/create-inventory";
import { EditInventory } from "@/pages/inventory/edit-inventory";
import StockIn from "@/pages/stock-in";
import { CreateStockIn } from "@/pages/stock-in/create-stock-in";
import StockInDetail from "@/pages/stock-in/stock-in-detail";
import StockOut from "@/pages/stock-out";
import { CreateStockOut } from "@/pages/stock-out/create-stock-out";
import StockOutDetail from "@/pages/stock-out/stock-out-detail";
import { createBrowserRouter, type RouteObject } from "react-router-dom";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <DashboardPage />,
    index: true,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/dashboard",
    element: <DashboardPage />,
  },
  {
    path: "/inventories",
    element: <Inventory />,
  },
  {
    path: "/inventories/create",
    element: <CreateInventory />,
  },
  {
    path: "/inventories/:id/edit",
    element: <EditInventory />,
  },
  {
    path: "/stocks-in",
    element: <StockIn />,
  },
  {
    path: "/stocks-in/create",
    element: <CreateStockIn />,
  },
  {
    path: "/stocks-in/:id",
    element: <StockInDetail />,
  },
  {
    path: "/stocks-out",
    element: <StockOut />,
  },
  {
    path: "/stocks-out/create",
    element: <CreateStockOut />,
  },
  {
    path: "/stocks-out/:id",
    element: <StockOutDetail />,
  },
];

export const route = createBrowserRouter(routes);
