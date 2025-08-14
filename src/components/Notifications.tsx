import React from 'react';

const Notifications: React.FC<{ alerts: string[] }> = ({ alerts }) => (
  <div style={{ position: 'fixed', top: 70, right: 32, zIndex: 100 }}>
    {alerts.map((alert, i) => (
      <div key={i} style={{ background: '#fffae6', color: '#222', border: '1px solid #ffe58f', borderRadius: 6, padding: '8px 16px', marginBottom: 8, boxShadow: '0 2px 8px #0001' }}>
        {alert}
      </div>
    ))}
  </div>
);

export default Notifications;
