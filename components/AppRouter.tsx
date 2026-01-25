import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomeScreen from './screens/HomeScreen';
import SettingsScreen from './screens/SettingsScreen';
import ProjectDetailScreen from './screens/ProjectDetailScreen';
import BottomNav from './BottomNav';

export default function AppRouter() {
  return (
    <HashRouter>
      <div className="min-h-[100dvh] bg-gray-50 dark:bg-black">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/project/:id" element={<ProjectDetailScreen />} />
        </Routes>
        <BottomNav />
      </div>
    </HashRouter>
  );
}
