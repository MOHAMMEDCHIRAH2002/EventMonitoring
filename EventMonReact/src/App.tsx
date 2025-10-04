/**
 * @fileoverview This is the main application component.
 * @version 1.0.0
 * @license MIT
 */

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './lib/router/routes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;