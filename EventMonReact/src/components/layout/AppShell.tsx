/**
 * @fileoverview This component defines the main application layout.
 * @version 1.0.0
 * @license MIT
 */

import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../lib/hooks/useAuth';

const AppShell: React.FC = () => {
  const { logout } = useAuth();

  return (
    <div>
      <header>
        <h1>EventMon</h1>
        <button onClick={logout}>Logout</button>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AppShell;