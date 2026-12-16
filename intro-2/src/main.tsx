import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import RegisterPage from "./pages/register/index.tsx";
import ProfilePage from "./pages/profile/index.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";

/* create a browser route function to enable multiple pages in a react web */
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/profile",
    element: <ProfilePage />,
  }
]);

/* createRoot(document.getElementById('root-for-main')!).render(
  <RouterProvider router={router} />
) */

/* The element ID 'root-for-main' comes from index.html  <div id="root-for-main"></div>*/
createRoot(document.getElementById("root-for-main")!).render(
  <StrictMode>
    {/* /* <App />
    <RegisterPage /> */}
    <RouterProvider router={router} />
  </StrictMode>,
);
