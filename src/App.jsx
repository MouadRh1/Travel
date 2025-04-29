import React, { Suspense, lazy } from 'react';
const RoutesPage = lazy(() => import("./components/Routes/Routes"));

export default function App() {
  return (
    <div>
      <Suspense fallback={<div>Chargement...</div>}>
        <RoutesPage />
      </Suspense>
    </div>
  );
}
