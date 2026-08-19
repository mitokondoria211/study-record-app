import { createBrowserRouter } from "react-router-dom";
import RecordCreatePage from "../features/records/RecordCreatePage";
import Dashboard from "../features/home/Dashboard";
import HomePage from "../features/home/HomePage";
import RootLayout from "../components/layout/RootLayout";
import RecordListPage from "../features/records/RecordListPage";
import RecordDetailPage from "../features/records/RecordDetail";
import RecordUpdatePage from "../features/records/RecordUpdate";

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
    ],
  },
]);
