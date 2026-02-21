import React from "react";
import { createBrowserRouter } from "react-router";
import { LandingPage } from "@/app/pages/LandingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "*",
    Component: () => <div className="min-h-screen flex items-center justify-center text-purple-500" style={{ fontFamily: 'Playfair Display, serif' }}>
      <div className="text-center">
        <span className="text-6xl block mb-4">🙀</span>
        <h1 className="text-3xl mb-2">404 - Page Not Found</h1>
        <p className="text-purple-400">This page has been knocked off the table.</p>
      </div>
    </div>,
  }
]);