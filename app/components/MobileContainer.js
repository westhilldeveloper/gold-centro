'use client';

import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import BottomNav from './BottomNav';

// A store that reports false during SSR and true after hydration.
// This replaces the "mounted" flag that was previously set in an effect.
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function MobileContainer({ children }) {
  const path = usePathname();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const isAdminPath = mounted && path?.startsWith('/admin');
  const isBranchPath = mounted && path?.startsWith('/branch');
  const isAgentPath = mounted && path?.startsWith('/agent');
  const hideNav = mounted && (path === '/login' || path === '/branch-login');

  // Admin / branch / agent have their own layouts — skip the mobile wrapper
  if (isAdminPath || isBranchPath || isAgentPath) {
    return <>{children}</>;
  }

  return (
    <div className="max-w-full mx-auto bg-white min-h-screen shadow-lg relative flex flex-col">
      <div className={`flex-1 overflow-y-auto p-4 ${hideNav ? 'pb-4' : 'pb-20'}`}>
        {children}
      </div>
      {mounted && !hideNav && <BottomNav />}
    </div>
  );
}