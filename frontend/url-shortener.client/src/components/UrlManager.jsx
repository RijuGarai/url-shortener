// src/components/UrlManager.jsx
import { useState, useEffect } from 'react';
import * as urlService from '../services/urlService';

export default function UrlManager() {
    const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
    
    const [urls, setUrls] = useState([]);
    const [newUrlInput, setNewUrlInput] = useState('');
    const [loading, setLoading] = useState(true);
    const [copiedId, setCopiedId] = useState(null); // Tracks which URL was just copied

    // READ: Load data on initial render
    useEffect(() => {
        loadUrls();
    }, []);

    const loadUrls = async () => {
        setLoading(true);
        try {
            const data = await urlService.getAllUrls();
            setUrls(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // CREATE: Handle form submission
    const handleCreate = async (e) => {
        e.preventDefault();
        if (!newUrlInput) return;

        try {
            await urlService.createUrl(newUrlInput);
            setNewUrlInput('');
            await loadUrls();
        } catch (error) {
            console.error("Error creating URL", error);
        }
    };

    // DELETE: Handle delete button
    const handleDelete = async (id) => {
        try {
            await urlService.deleteUrl(id);
            setUrls(urls.filter(url => url.id !== id));
        } catch (error) {
            console.error("Error deleting URL", error);
        }
    };

    // UPDATE: Quick prompt to update a URL
    const handleUpdate = async (id, currentOriginalUrl) => {
        const newUrl = prompt("Enter the new destination URL:", currentOriginalUrl);
        if (newUrl && newUrl !== currentOriginalUrl) {
            try {
                await urlService.updateUrl(id, newUrl);
                await loadUrls();
            } catch (error) {
                console.error("Error updating URL", error);
            }
        }
    };

    // COPY TO CLIPBOARD
    const handleCopy = (shortCode, id) => {
        const fullUrl = `${BASE_URL}/${shortCode}`;
        navigator.clipboard.writeText(fullUrl);
        
        // Show visual feedback
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000); // Revert after 2 seconds
    };

    return (
        <div style={{ textAlign: 'left' }}>
            <h2>URL Dashboard</h2>

            {/* CREATE FORM */}
            <form onSubmit={handleCreate} style={{ marginBottom: '2rem' }}>
                <input 
                    type="url" 
                    placeholder="https://example.com" 
                    value={newUrlInput}
                    onChange={(e) => setNewUrlInput(e.target.value)}
                    style={{ padding: '0.5rem', width: '300px', marginRight: '1rem', borderRadius: '4px', border: '1px solid #555', backgroundColor: '#222', color: 'white' }}
                    required
                />
                <button type="submit" style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>Shorten URL</button>
            </form>

            {/* READ LIST */}
            {loading ? <p>Loading URLs...</p> : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid white', textAlign: 'left' }}>
                            <th style={{ padding: '0.5rem' }}>Short Code</th>
                            <th>Original URL</th>
                            <th>Clicks</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {urls.map(url => (
                            <tr key={url.id} style={{ borderBottom: '1px solid #444' }}>
                                <td style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <a href={`${BASE_URL}/${url.shortCode}`} target="_blank" rel="noreferrer" style={{ color: '#61dafb' }}>
                                        /{url.shortCode}
                                    </a>
                                    
                                    {/* NEW COPY BUTTON */}
                                    <button 
                                        onClick={() => handleCopy(url.shortCode, url.id)}
                                        style={{
                                            padding: '0.2rem 0.5rem',
                                            fontSize: '0.7rem',
                                            cursor: 'pointer',
                                            backgroundColor: copiedId === url.id ? '#4ade80' : '#333',
                                            color: copiedId === url.id ? '#000' : 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            transition: 'background-color 0.2s'
                                        }}
                                        title="Copy full URL"
                                    >
                                        {copiedId === url.id ? 'Copied!' : 'Copy'}
                                    </button>
                                </td>
                                <td style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {url.originalUrl}
                                </td>
                                <td>{url.clicks || 0}</td>
                                <td>
                                    <button onClick={() => handleUpdate(url.id, url.originalUrl)} style={{ marginRight: '0.5rem', fontSize: '0.8rem', padding: '0.2rem 0.5rem', cursor: 'pointer' }}>Edit</button>
                                    <button onClick={() => handleDelete(url.id)} style={{ backgroundColor: '#f87171', color: 'white', fontSize: '0.8rem', padding: '0.2rem 0.5rem', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            {!loading && urls.length === 0 && <p style={{ color: '#888' }}>No URLs found. Create one above!</p>}
        </div>
    );
}