import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserSquare2, 
  BookOpen, 
  ClipboardCheck, 
  GraduationCap, 
  Bell, 
  LogOut 
} from 'lucide-react';

const Sidebar = ({ user, onLogout }) => {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} />, roles: ['admin', 'teacher', 'student'] },
    { name: 'Students', path: '/students', icon: <Users size={20} />, roles: ['admin', 'teacher'] },
    { name: 'Teachers', path: '/teachers', icon: <UserSquare2 size={20} />, roles: ['admin'] },
    { name: 'Courses', path: '/courses', icon: <BookOpen size={20} />, roles: ['admin', 'teacher'] },
    { name: 'Attendance', path: '/attendance', icon: <ClipboardCheck size={20} />, roles: ['teacher', 'student'] },
    { name: 'Results', path: '/results', icon: <GraduationCap size={20} />, roles: ['teacher', 'student'] },
    { name: 'Notifications', path: '/notifications', icon: <Bell size={20} />, roles: ['admin', 'teacher', 'student'] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(user.role));

  return (
    <aside className="glass-card sidebar" style={{ 
      position: 'fixed', 
      left: '1.5rem', 
      top: '1.5rem', 
      bottom: '1.5rem', 
      width: '260px', 
      padding: '2rem 1rem', 
      display: 'flex', 
      flexDirection: 'column',
      zIndex: 100
    }}>
      <div style={{ padding: '0 1rem', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', background: 'linear-gradient(135deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          COLLAGE
        </h2>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', letterSpacing: '1px' }}>ANTIGRAVITY SYSTEM</p>
      </div>

      <nav style={{ flex: 1 }}>
        {filteredMenu.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '0.8rem 1rem',
              borderRadius: '12px',
              color: isActive ? 'white' : 'var(--text-secondary)',
              background: isActive ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
              textDecoration: 'none',
              marginBottom: '0.5rem',
              transition: 'all 0.2s',
              border: isActive ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent'
            })}
          >
            {item.icon}
            <span style={{ fontWeight: '500' }}>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem', borderTop: '1px solid var(--glass-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
            {user.full_name[0]}
          </div>
          <div>
            <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>{user.full_name}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{user.role}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          style={{ 
            width: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '10px', 
            background: 'transparent', 
            border: 'none', 
            color: '#ef4444', 
            cursor: 'pointer',
            padding: '0.5rem',
            fontSize: '0.9rem'
          }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
