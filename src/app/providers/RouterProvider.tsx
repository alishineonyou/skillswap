import { Suspense } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from '../router';

export const RouterProvider = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Загрузка...</div>}>
        <AppRouter />
      </Suspense>
    </BrowserRouter>
  );
};
