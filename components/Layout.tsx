import React from 'react';
import BottomNav from './BottomNav';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-white dark:bg-black text-black dark:text-white">
      <main>
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
