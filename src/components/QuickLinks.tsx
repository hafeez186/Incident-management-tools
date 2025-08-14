import React from 'react';

const QuickLinks: React.FC = () => (
  <div style={{ background: '#fff', color: '#222', borderRadius: 8, padding: 24, minWidth: 200, boxShadow: '0 2px 8px #0001', marginTop: 32 }}>
    <h3>Quick Links</h3>
    <ul style={{ listStyle: 'none', padding: 0 }}>
      <li><a href="#" style={{ color: '#61dafb' }}>Create Change Request</a></li>
      <li><a href="#" style={{ color: '#61dafb' }}>View Reports</a></li>
      <li><a href="#" style={{ color: '#61dafb' }}>Service Catalog</a></li>
      <li><a href="#" style={{ color: '#61dafb' }}>Knowledge Base</a></li>
    </ul>
  </div>
);

export default QuickLinks;
