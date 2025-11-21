
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, NavLink, useLocation, Navigate } from 'react-router-dom';
import { MENU_ITEMS } from './constants';
import Dashboard from './components/Dashboard';
import EnterpriseManager from './components/EnterpriseManager';
import SafetyControl from './components/SafetyControl';
import AccessControl from './components/AccessControl';
import Operations from './components/Operations';
import Settings from './components/Settings';
import DeviceManager from './components/DeviceManager';
import GeminiAssistant from './components/GeminiAssistant';
import Login from './components/Login';
import { Menu, X, LogOut, Bell } from 'lucide-react';

// Sidebar Component
const Sidebar = ({ isOpen, setIsOpen, onLogout }: { isOpen: boolean, setIsOpen: (v: boolean) => void, onLogout: () => void }) => {
  const location = useLocation();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed md:static inset-y-0 left-0 z-30 w-64 bg-slate-900 text-slate-300 transform transition-transform duration-200 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 flex flex-col shadow-xl`}>
        <div className="h-16 flex items-center px-6 bg-slate-950 text-white font-bold text-xl tracking-tight border-b border-slate-800">
          <div className="w-8 h-8 bg-blue-600 rounded-lg mr-3 flex items-center justify-center">
            <span className="text-lg">E</span>
          </div>
          EcoPark
        </div>

        <div className="flex-1 overflow-y-auto py-6">
          <nav className="px-4 space-y-1">
            {MENU_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' 
                      : 'hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <item.icon size={20} className={`mr-3 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={onLogout}
            className="flex items-center w-full px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <LogOut size={20} className="mr-3" />
            退出登录
          </button>
          <div className="mt-4 px-4 text-xs text-slate-600">
            v2.4.0 | Build 20231024
          </div>
        </div>
      </div>
    </>
  );
};

// Main App Component
const App: React.FC = () => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Check for existing session (Simulated)
  useEffect(() => {
    const session = localStorage.getItem('ecopark_session');
    if (session) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('ecopark_session', 'active');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('ecopark_session');
    setIsAuthenticated(false);
  };

  // If not authenticated, render Login page
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  // If authenticated, render Main Layout
  return (
    <Router>
      <div className="flex h-screen bg-slate-50 overflow-hidden">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} onLogout={handleLogout} />

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 z-10 shadow-sm">
            <div className="flex items-center">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100 focus:outline-none"
              >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <h2 className="text-lg font-semibold text-slate-800 ml-2 md:ml-0 hidden md:block">
                电镀工业园区运营管理平台
              </h2>
            </div>

            <div className="flex items-center space-x-4">
               <div className="relative cursor-pointer hover:bg-slate-50 p-2 rounded-full transition-colors group">
                  <Bell size={20} className="text-slate-600 group-hover:text-slate-800" />
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
               </div>
               <div className="flex items-center pl-4 border-l border-slate-200">
                  <img 
                    src="https://i.pravatar.cc/150?img=12" 
                    alt="Admin" 
                    className="h-8 w-8 rounded-full border border-slate-200"
                  />
                  <div className="ml-3 hidden md:block">
                     <p className="text-sm font-medium text-slate-700">管理员</p>
                     <p className="text-xs text-slate-500">园区运营中心</p>
                  </div>
               </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto bg-slate-50 relative">
             <Routes>
               <Route path="/" element={<Dashboard />} />
               <Route path="/enterprises" element={<EnterpriseManager />} />
               <Route path="/safety" element={<SafetyControl />} />
               <Route path="/access" element={<AccessControl />} />
               <Route path="/operations" element={<Operations />} />
               <Route path="/devices" element={<DeviceManager />} />
               <Route path="/settings" element={<Settings />} />
               <Route path="*" element={<Navigate to="/" replace />} />
             </Routes>
          </main>
          
          <GeminiAssistant />
        </div>
      </div>
    </Router>
  );
};

export default App;
