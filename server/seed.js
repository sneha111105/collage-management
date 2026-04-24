const db = require('./db');
const bcrypt = require('bcryptjs');

const seed = () => {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  
  try {
    db.prepare('INSERT INTO users (username, password, role, full_name, email) VALUES (?, ?, ?, ?, ?)').run(
      'admin', 
      hashedPassword, 
      'admin', 
      'Admin User', 
      'admin@collage.edu'
    );
    console.log('Admin user created: admin / admin123');
    
    // Seed some stats
    db.prepare('INSERT INTO notifications (title, message, target_role) VALUES (?, ?, ?)').run(
      'Welcome to Antigravity CMS', 
      'Explore the futuristic dashboard and manage your college data with ease.', 
      'all'
    );
    
    console.log('Database seeded successfully.');
  } catch (err) {
    console.log('Admin already exists or error occurred:', err.message);
  }
};

seed();
