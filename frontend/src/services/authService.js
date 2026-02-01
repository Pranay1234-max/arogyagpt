import api from '../api/axios';

const AuthService = {
    login: async (credentials) => {
        try {
            console.log("Attempting login with:", credentials);
            const response = await api.post('/auth/login', credentials);
            console.log("Login response:", response.data);

            let token = null;
            if (typeof response.data === 'string') {
                token = response.data;
            } else if (response.data.token) {
                token = response.data.token;
            } else if (response.data.accessToken) {
                token = response.data.accessToken;
            } else if (response.data.jwt) {
                token = response.data.jwt;
            }

            if (token) {
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(response.data));
                console.log("Token stored successfully:", token.substring(0, 10) + "...");
                return { ...response.data, token }; // Ensure token is returned in object
            } else {
                console.warn("Token not found in response data:", response.data);
                throw new Error("No token received from server");
            }

            return response.data;
        } catch (error) {
            console.error("Login service error:", error);
            throw error;
        }
    },

    register: async (userData) => {
        try {
            const response = await api.post('/auth/register', userData);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    resetPassword: async (resetData) => {
        try {
            const response = await api.post('/auth/reset-password', resetData);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    },

    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    },

    getCurrentUser: () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return null; // Ensure we don't return a user without a token

            const user = localStorage.getItem('user');
            return user ? JSON.parse(user) : null;
        } catch (error) {
            return null;
        }
    }
};

export default AuthService;
