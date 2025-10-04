
/**
 * @fileoverview This file defines the application routes.
 * @version 1.0.0
 * @license MIT
 */

import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '../state/store';

const AppShell = lazy(() => import('../../components/layout/AppShell'));
const Login = lazy(() => import('../../pages/Auth/Login'));
const Dashboard = lazy(() => import('../../pages/Dashboard'));
const EventsList = lazy(() => import('../../pages/Events/EventsList'));

import Protected from './Protected';

const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={<Protected><AppShell /></PrivateRoute>}
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="events" element={<EventsList />} />
          <Route path="" element={<Navigate to="/dashboard" />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
