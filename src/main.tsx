import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { router } from "./app/router";
import { AppProvider } from "./context";
import { AuthProvider } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";

import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <AppProvider>
        <NotificationProvider>
          <RouterProvider router={router}/>
        </NotificationProvider>
      </AppProvider>
    </AuthProvider>
  </React.StrictMode>
); 
