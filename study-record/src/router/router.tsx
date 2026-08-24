import { createBrowserRouter } from "react-router-dom";
import RecordCreatePage from "../pages/records/RecordCreatePage";
import Dashboard from "../pages/home/Dashboard";
import HomePage from "../pages/home/HomePage";
import RootLayout from "../components/layout/RootLayout";
import RecordListPage from "../pages/records/RecordListPage";
import RecordDetailPage from "../pages/records/RecordDetail";
import RecordUpdatePage from "../pages/records/RecordUpdate";
import NotFound from "../pages/NotFound";

// /records
// /records/new
// /records/:recordId
// /records/:recordId/edit
// /dashboard
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/records",
        element: <RecordListPage />,
      },
      {
        path: "/records/new",
        element: <RecordCreatePage />,
      },
      {
        path: "/records/:recordId",
        element: <RecordDetailPage />,
      },
      {
        path: "/records/:recordId/edit",
        element: <RecordUpdatePage />,
      },
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
