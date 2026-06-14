// src/components/DbStatus.jsx
import { useState, useEffect } from 'react';
import { checkDatabaseStatus } from '../services/api';
import './DbStatus.css'; // Import the new CSS file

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

    // Helper variable to keep the JSX clean
    const isConnected = dbStatus?.status === 'Connected';

    return (
        <div className="db-status-container">
            <div className="db-status-header">
                <h1 className="db-status-title">🔗 SwiftLink Shortener</h1>

                <div className="db-status-badge">
                    {loadingDb ? (
                        <span>⏳ Checking connection...</span>
                    ) : (
                        <span className={`status-text ${isConnected ? 'connected' : 'offline'}`}>
                            {isConnected ? '🟢 Database Connected' : '🔴 Database Offline'}
                        </span>
                    )}
                </div>
            </div>

            {/* ERROR BANNER (If DB is down) */}
            {!isConnected && !loadingDb && (
                <div className="db-error-banner">
                    <strong>Error: </strong> {dbStatus?.errorMessage || "Could not connect to the backend server."}
                </div>
            )}
        </div>
    );
}