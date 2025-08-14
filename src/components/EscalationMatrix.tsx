import React, { useEffect, useState } from 'react';

interface Escalation {
  level: number;
  contact: string;
  email: string;
}

const EscalationMatrix: React.FC<{ show: boolean }> = ({ show }) => {
  const [matrix, setMatrix] = useState<Escalation[]>([]);

  useEffect(() => {
    if (show) {
      fetch('http://localhost:4000/api/escalation-matrix')
        .then(res => res.json())
        .then(setMatrix);
    }
  }, [show]);

  if (!show) return null;

  return (
    <div style={{ marginBottom: 24 }}>
      <h2>Escalation Matrix</h2>
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Level</th>
            <th>Contact</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {matrix.map(e => (
            <tr key={e.level}>
              <td>{e.level}</td>
              <td>{e.contact}</td>
              <td>{e.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EscalationMatrix;
