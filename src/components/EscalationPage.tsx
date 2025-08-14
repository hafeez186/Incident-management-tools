import React from 'react';
import EscalationMatrix from './EscalationMatrix';

const EscalationPage: React.FC = () => (
  <div style={{ marginLeft: 220, padding: 24 }}>
    <h2>Escalation Matrix</h2>
    <EscalationMatrix show={true} />
  </div>
);

export default EscalationPage;
