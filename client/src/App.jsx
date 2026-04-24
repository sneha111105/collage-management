import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Sidebar from './components/Sidebar';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  const handleLogin = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <div className="app-container">
        {user && <Sidebar user={user} onLogout={handleLogout} />}
        <main className={user ? 'main-content with-sidebar' : 'main-content'}>
          <Routes>
            <Route path="/login" element={!user ? <OnLogin onLogin={handleLogin} /> : <Navigate to="/" />} />
            <Route path="/" element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} />
            <Route path="/students" element={user ? <Dashboard view="students" user={user} /> : <Navigate to="/login" />} />
            <Route path="/teachers" element={user ? <Dashboard view="teachers" user={user} /> : <Navigate to="/login" />} />
            <Route path="/courses" element={user ? <Dashboard view="courses" user={user} /> : <Navigate to="/login" />} />
            <Route path="/attendance" element={user ? <Dashboard view="attendance" user={user} /> : <Navigate to="/login" />} />
            <Route path="/results" element={user ? <Dashboard view="results" user={user} /> : <Navigate to="/login" />} />
            <Route path="/notifications" element={user ? <Dashboard view="notifications" user={user} /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

const OnLogin = ({ onLogin }) => {
  return <Login onLogin={onLogin} />;
};

export default App;
