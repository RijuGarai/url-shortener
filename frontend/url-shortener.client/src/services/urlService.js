const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
const URL_ENDPOINT = `${API_BASE_URL}/api/urls`; 

// READ ALL: Fetch all shortened URLs
export const getAllUrls = async () => {
    const response = await fetch(URL_ENDPOINT);
    if (!response.ok) throw new Error('Failed to fetch URLs');
    return await response.json();
};

// CREATE: Send a new URL to be shortened
export const createUrl = async (originalUrl) => {
    const response = await fetch(URL_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl }) 
    });
    if (!response.ok) throw new Error('Failed to create short URL');
    return await response.json();
};

// UPDATE: Update an existing URL
export const updateUrl = async (id, newOriginalUrl) => {
    const response = await fetch(`${URL_ENDPOINT}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, originalUrl: newOriginalUrl })
    });
    if (!response.ok) throw new Error('Failed to update URL');
    return true; 
};

// DELETE: Remove a shortened URL
export const deleteUrl = async (id) => {
    const response = await fetch(`${URL_ENDPOINT}/${id}`, {
        method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete URL');
    return true;
};