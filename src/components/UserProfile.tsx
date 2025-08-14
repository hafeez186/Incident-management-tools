import React from 'react';

const UserProfile: React.FC = () => (
  <div style={{ position: 'fixed', top: 16, right: 32, display: 'flex', alignItems: 'center', gap: 12, zIndex: 100 }}>
    <img src="https://ui-avatars.com/api/?name=User&background=61dafb&color=222" alt="User Avatar" style={{ width: 40, height: 40, borderRadius: '50%' }} />
    <span style={{ color: '#fff', fontWeight: 600 }}>John Doe</span>
  </div>
);

export default UserProfile;
