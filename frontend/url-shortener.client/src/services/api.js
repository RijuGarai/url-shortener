// src/services/api.js

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

export const checkDatabaseStatus = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/Diagnostics/db-check`);

        // The backend returns our DatabaseStatus model as JSON 
        // whether it is a 200 OK or a 503 error.
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error checking database status:", error);
        // This catches network errors (e.g., if the .NET container is completely down)
        return {
            status: "Error",
            errorMessage: "Could not reach the backend API. Is the server running?"
        };
    }
};