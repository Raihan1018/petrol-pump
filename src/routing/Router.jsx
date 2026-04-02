import { createBrowserRouter } from "react-router";
import Layout from "../Layout/Layout";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <div>Home</div> },
      { path: "/about", element: <div>About</div> },
    ],
  },
]);
