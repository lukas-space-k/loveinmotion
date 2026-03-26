import { useState, useEffect } from 'react';
import { directusUrl } from '../lib/directus';

function StatusBanner() {
  const [connected, setConnected] = useState<boolean | null>(null);

  useEffect(() => {
    fetch(`${directusUrl}/server/health`)
      .then((res) => res.json())
      .then(() => setConnected(true))
      .catch(() => setConnected(false));
  }, []);

  if (connected === null) return null;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 'var(--space-md)' }}>
      <div className={`badge ${connected ? 'badge--success' : 'badge--error'}`}>
        <span className="badge__dot" />
        {connected ? 'Directus verbunden' : 'Directus offline'}
      </div>
    </div>
  );
}

export default StatusBanner;
