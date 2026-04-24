import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  TrendingUp, 
  Plus, 
  Search, 
  Filter 
} from 'lucide-react';

const Dashboard = ({ user, view = 'overview' }) => {
  const [stats, setStats] = useState({ students: 0, teachers: 0, courses: 0 });
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    if (view !== 'overview') fetchData();
  }, [view]);

  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/stats', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/${view}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderOverview = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
      <StatCard title="Total Students" value={stats.students} icon={<Users size={30} />} color="#6366f1" />
      <StatCard title="Total Teachers" value={stats.teachers} icon={<GraduationCap size={30} />} color="#a855f7" />
      <StatCard title="Active Courses" value={stats.courses} icon={<BookOpen size={30} />} color="#ec4899" />
      <StatCard title="Average Attendance" value="92%" icon={<TrendingUp size={30} />} color="#10b981" />
    </div>
  );

  const renderListView = () => (
    <div className="glass-card" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', textTransform: 'capitalize' }}>{view} Management</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} size={16} />
            <input type="text" className="input-glass" style={{ paddingLeft: '35px', width: '200px' }} placeholder="Search..." />
          </div>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus size={18} /> Add {view.slice(0, -1)}
          </button>
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
            <th style={{ padding: '1rem' }}>Name</th>
            <th style={{ padding: '1rem' }}>{view === 'students' ? 'Roll No' : view === 'teachers' ? 'Employee ID' : 'Code'}</th>
            <th style={{ padding: '1rem' }}>Department</th>
            <th style={{ padding: '1rem' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <td style={{ padding: '1rem' }}>{item.full_name || item.name}</td>
              <td style={{ padding: '1rem' }}>{item.roll_no || item.employee_id || item.code}</td>
              <td style={{ padding: '1rem' }}>{item.department || 'N/A'}</td>
              <td style={{ padding: '1rem' }}>
                <button style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'white', padding: '4px 12px', borderRadius: '6px', cursor: 'pointer' }}>View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderAttendance = () => (
    <div className="glass-card" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Mark Attendance</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="input-group">
          <label>Select Course</label>
          <select className="input-glass" style={{ background: '#1e1b4b' }}>
            <option>Advanced Web Development</option>
            <option>Database Systems</option>
          </select>
        </div>
        <div className="input-group">
          <label>Date</label>
          <input type="date" className="input-glass" defaultValue={new Date().toISOString().split('T')[0]} />
        </div>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
            <th style={{ padding: '1rem' }}>Student Name</th>
            <th style={{ padding: '1rem' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((student, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <td style={{ padding: '1rem' }}>{student.full_name}</td>
              <td style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn-primary" style={{ padding: '5px 15px', fontSize: '0.8rem', background: '#10b981' }}>Present</button>
                  <button className="btn-primary" style={{ padding: '5px 15px', fontSize: '0.8rem', background: '#ef4444' }}>Absent</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderResults = () => (
    <div className="glass-card" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Semester Results</h2>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {data.map((res, idx) => (
          <div key={idx} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem' }}>
            <div>
              <p style={{ fontWeight: 'bold' }}>{res.course_name || "CS-301: Computer Networks"}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Grade: A+</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>95/100</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="glass-card" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Announcements</h2>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {data.map((notif, idx) => (
          <motion.div 
            key={idx} 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card" 
            style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-primary)' }}
          >
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{notif.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{notif.message}</p>
            <p style={{ fontSize: '0.7rem', marginTop: '1rem', opacity: 0.5 }}>{new Date(notif.created_at).toLocaleDateString()}</p>
          </motion.div>
        ))}
        {data.length === 0 && <p>No new announcements.</p>}
      </div>
    </div>
  );

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Hello, {user.full_name.split(' ')[0]}!</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Here's what's happening at the college today.</p>
      </header>

      {view === 'overview' && renderOverview()}
      {['students', 'teachers', 'courses'].includes(view) && renderListView()}
      {view === 'attendance' && renderAttendance()}
      {view === 'results' && renderResults()}
      {view === 'notifications' && renderNotifications()}
    </div>
  );
};

const StatCard = ({ title, value, icon, color }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="glass-card" 
    style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', cursor: 'default' }}
  >
    <div style={{ width: '60px', height: '60px', borderRadius: '15px', background: `${color}20`, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {icon}
    </div>
    <div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>{title}</p>
      <h3 style={{ fontSize: '1.8rem', fontWeight: '700' }}>{value}</h3>
    </div>
  </motion.div>
);

export default Dashboard;
