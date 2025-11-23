const BASE_URL = 'http://localhost:8081/api'; // Adjust if your backend runs on a different port/host

// --- Helper function for making API requests (now a private function) ---
async function apiRequest(endpoint, method = 'GET', body = null) {
    const token = getDecryptedToken('eat');
    const url = `${BASE_URL}${endpoint}`;
    const headers = {
        'Content-Type': 'application/json',
        // Authorization header should be added here in a real application
        'Authorization': `Bearer ${token}` 
    };

    const config = {
        method,
        headers,
    };

    if (body) {
        config.body = JSON.stringify(body);
    }

    try {
        const response = await fetch(url, config);

        if (!response.ok) {
            // Attempt to parse JSON error message if available, otherwise use status text
            const errorText = await response.text();
            let errorMessage = `API Error: ${response.status} ${response.statusText}`;
            try {
                const errorBody = JSON.parse(errorText);
                errorMessage = errorBody.message || errorBody.error || errorMessage;
            } catch (e) {
                // If parsing fails, use status text
            }
            throw new Error(errorMessage);
        }

        // Return raw response for 204 No Content, otherwise return parsed JSON
        return response.status === 204 ? null : await response.json();

    } catch (error) {
        console.error("API Request Failed:", error);
        throw error;
    }
}
