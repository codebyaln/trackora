class ApiService {
    /**
     * @param {string} baseURL - The base URL for all API requests (e.g., 'https://api.myapp.com/v1').
     * @param {string | null} defaultToken - Optional default Bearer token for authentication.
     */
    constructor(baseURL) {
        
        const accessToken = getDecryptedToken('eat');

        this.baseURL = baseURL;
        this.defaultHeaders = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        };
        
            this.setAuthToken(accessToken);
        
    }

    /**
     * Sets the Authorization header for all subsequent requests.
     * @param {string} token - The Bearer token.
     */
    setAuthToken(token) {
        this.defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    /**
     * Handles the fetch request, common headers, and error parsing.
     * @param {string} path - The specific endpoint path (e.g., '/users').
     * @param {RequestInit} options - The standard fetch options object.
     * @returns {Promise<any>} The parsed JSON response data.
     */
    async _request(path, options) {
        const url = `${this.baseURL}${path}`;
        const finalOptions = {
            ...options,
            headers: {
                ...this.defaultHeaders,
                ...options.headers, // Allow overriding default headers
            },
        };

        try {
            const response = await fetch(url, finalOptions);

            if (!response.ok) {
                let errorDetails = `HTTP error! Status: ${response.status}`;
                try {
                    const errorBody = await response.json();
                    errorDetails = errorBody;
                } catch (e) {
                }
                
                error.status = response.status;
                error.details = errorDetails;
                throw error;
            }

            if (response.status === 204) {
                return null;
            }

            return await response.json();

        } catch (error) {
            if (error.status) {
                throw error;
            } else {
                console.error("Network or unexpected error:", error);
                throw new Error("A network or unexpected error occurred.");
            }
        }
    }
    

    get(path, config = {}) {
        return this._request(path, { ...config, method: 'GET' });
    }

    post(path, data, config = {}) {
        return this._request(path, {
            ...config,
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    put(path, data, config = {}) {
        return this._request(path, {
            ...config,
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    delete(path, config = {}) {
        return this._request(path, { ...config, method: 'DELETE' });
    }
}