import React from 'react';
import BottomNav from './BottomNav';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen pb-16 bg-white dark:bg-black text-black dark:text-white">
      <main className="p-4">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
