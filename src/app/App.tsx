import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return (
    <div className="antialiased">
      <RouterProvider router={router} />
    </div>
  );
}
