// src/components/DbStatus.jsx
import { useState, useEffect } from 'react';
import { checkDatabaseStatus } from '../services/api';

export default function DbStatus() {
  const [dbStatus, setDbStatus] = useState(null);
  const [loadingDb, setLoadingDb] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      setLoadingDb(true);
      const result = await checkDatabaseStatus();
      setDbStatus(result);
      setLoadingDb(false);
    };

    fetchStatus();
  }, []);

  return (
    <div style={{ marginBottom: '2rem' }}>
      {/* FIXED: Added flexWrap and gap to prevent overlap */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        flexWrap: 'wrap', 
        gap: '1rem',
        borderBottom: '1px solid #444', 
        paddingBottom: '1rem' 
      }}>
        <h1 style={{ margin: 0 }}>🔗 SwiftLink Shortener</h1>
        
        <div style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', borderRadius: '4px', backgroundColor: '#1a1a1a', border: '1px solid #333' }}>
          {loadingDb ? (
            <span>⏳ Checking connection...</span>
          ) : (
            <span style={{ color: dbStatus?.status === 'Connected' ? '#4ade80' : '#f87171' }}>
              {dbStatus?.status === 'Connected' ? '🟢 Database Connected' : '🔴 Database Offline'}
            </span>
          )}
        </div>
      </div>

      {/* ERROR BANNER (If DB is down) */}
      {dbStatus?.status !== 'Connected' && !loadingDb && (
        <div style={{ backgroundColor: '#7f1d1d', color: 'white', padding: '1rem', borderRadius: '4px', marginTop: '1rem' }}>
          <strong>Error: </strong> {dbStatus?.errorMessage || "Could not connect to the backend server."}
        </div>
      )}
    </div>
  );
}