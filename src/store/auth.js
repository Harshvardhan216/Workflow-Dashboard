import { defineStore } from 'pinia';
import authService from '@/services/authService';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: authService.getCurrentUser(),
        token: authService.getToken(),
        isAuthenticated: authService.isAuthenticated(),
        loading: false,
        error: null,
    }),

    getters: {
        /**
         * Get user's full name
         */
        userName: (state) => state.user?.name || 'Guest',

        /**
         * Get user's email
         */
        userEmail: (state) => state.user?.email || '',

        /**
         * Get user's avatar
         */
        userAvatar: (state) => state.user?.avatar || '',

        /**
         * Check if user has admin role
         */
        isAdmin: (state) => state.user?.role === 'admin',
    },

    actions: {
        /**
         * Login action
         * @param {Object} credentials - { email, password }
         */
        async login(credentials) {
            this.loading = true;
            this.error = null;

            try {
                const { user, token } = await authService.login(credentials);
                this.user = user;
                this.token = token;
                this.isAuthenticated = true;
                return { success: true };
            } catch (error) {
                this.error = error.message || 'Login failed';
                return { success: false, error: this.error };
            } finally {
                this.loading = false;
            }
        },

        /**
         * Logout action
         */
        logout() {
            authService.logout();
            this.user = null;
            this.token = null;
            this.isAuthenticated = false;
            this.error = null;
        },

        /**
         * Clear error
         */
        clearError() {
            this.error = null;
        },
    },
});
