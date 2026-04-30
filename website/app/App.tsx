import { useState } from 'react';
import { LoginForm } from './components/LoginForm';
import { Dashboard } from './components/Dashboard';
import { SettingsPage } from './components/SettingsPage';

type AppView = 'login' | 'dashboard' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('login');

  const handleLogin = () => {
    setCurrentView('dashboard');
  };

  const handleNavigateToSettings = () => {
    setCurrentView('settings');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentView('login');
  };

  return (
    <div className="size-full">
      {currentView === 'login' && (
        <LoginForm onLogin={handleLogin} />
      )}
      {currentView === 'dashboard' && (
        <Dashboard onNavigateToSettings={handleNavigateToSettings} onLogout={handleLogout} />
      )}
      {currentView === 'settings' && (
        <SettingsPage onBack={handleBackToDashboard} />
      )}
    </div>
  );
}