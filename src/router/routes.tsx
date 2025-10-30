import { lazy } from "react";

// ** Pages
import ErrorPage from "@/pages/Error/ErrorPage";

// ** Routes packages
import { type RouteObject } from "react-router-dom";

// ** render components as a lazy load component
const App = lazy(() => import("@/App"));

// **home page
const HomePage = lazy(() => import("@/pages/HomePage/HomePage"));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [{ index: true, element: <HomePage /> }],
  },
];

export default routes;
