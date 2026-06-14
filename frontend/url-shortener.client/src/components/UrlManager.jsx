// src/components/UrlManager.jsx
import { useState, useEffect } from 'react';
import * as urlService from '../services/urlService';
import './UrlManager.css'; // Import the new CSS

export default function UrlManager() {
    const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

    const [urls, setUrls] = useState([]);
    const [newUrlInput, setNewUrlInput] = useState('');
    const [loading, setLoading] = useState(true);
    const [copiedId, setCopiedId] = useState(null);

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

    const handleDelete = async (id) => {
        try {
            await urlService.deleteUrl(id);
            setUrls(urls.filter(url => url.id !== id));
        } catch (error) {
            console.error("Error deleting URL", error);
        }
    };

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

    const handleCopy = (shortCode, id) => {
        const fullUrl = `${BASE_URL}/${shortCode}`;
        navigator.clipboard.writeText(fullUrl);

        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    useEffect(() => {
        loadUrls();
    }, []);

    return (
        <div className="url-manager-container">
            <h2>URL Dashboard</h2>

            <form onSubmit={handleCreate} className="url-form">
                <input
                    type="url"
                    placeholder="https://example.com"
                    value={newUrlInput}
                    onChange={(e) => setNewUrlInput(e.target.value)}
                    className="url-input"
                    required
                />
                <button type="submit" className="btn-submit">Shorten URL</button>
            </form>

            {loading ? <p>Loading URLs...</p> : (
                <table className="url-table">
                    <thead>
                        <tr>
                            <th>Short Code</th>
                            <th>Original URL</th>
                            <th>Clicks</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {urls.map(url => (
                            <tr key={url.id}>
                                <td className="short-code-cell">
                                    <a href={`${BASE_URL}/${url.shortCode}`} target="_blank" rel="noreferrer" className="short-link">
                                        /{url.shortCode}
                                    </a>

                                    <button
                                        onClick={() => handleCopy(url.shortCode, url.id)}
                                        className={`btn-copy ${copiedId === url.id ? 'copied' : ''}`}
                                        title="Copy full URL"
                                    >
                                        {copiedId === url.id ? 'Copied!' : 'Copy'}
                                    </button>
                                </td>
                                <td className="original-url-cell">
                                    {url.originalUrl}
                                </td>
                                <td>{url.clicks || 0}</td>
                                <td>
                                    <button onClick={() => handleUpdate(url.id, url.originalUrl)} className="btn-action btn-edit">Edit</button>
                                    <button onClick={() => handleDelete(url.id)} className="btn-action btn-delete">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            {!loading && urls.length === 0 && <p className="empty-state">No URLs found. Create one above!</p>}
        </div>
    );
}