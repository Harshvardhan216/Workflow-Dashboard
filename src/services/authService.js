import apiClient from './api';

/**
 * Authentication Service
 * Handles user authentication (mock implementation)
 */
class AuthService {
    /**
     * Login user
     * @param {Object} credentials - { email, password }
     * @returns {Promise} - User data and token
     */
    async login(credentials) {
        try {
            // Mock authentication - in production, this would call a real API
            // For demo purposes, accept any email/password

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            if (!credentials.email || !credentials.password) {
                throw new Error('Email and password are required');
            }

            // Mock user data
            const user = {
                id: 1,
                name: credentials.email.split('@')[0],
                email: credentials.email,
                role: 'admin',
                avatar: `https://ui-avatars.com/api/?name=${credentials.email.split('@')[0]}&background=6366f1&color=fff`,
            };

            // Mock token
            const token = 'mock-jwt-token-' + Date.now();

            // Store in localStorage
            localStorage.setItem('auth_token', token);
            localStorage.setItem('user', JSON.stringify(user));

            return { user, token };
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    }

    /**
     * Logout user
     */
    logout() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
    }

    /**
     * Get current user from localStorage
     * @returns {Object|null} - User data or null
     */
    getCurrentUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }

    /**
     * Check if user is authenticated
     * @returns {boolean}
     */
    isAuthenticated() {
        return !!localStorage.getItem('auth_token');
    }

    /**
     * Get auth token
     * @returns {string|null}
     */
    getToken() {
        return localStorage.getItem('auth_token');
    }
}

export default new AuthService();
