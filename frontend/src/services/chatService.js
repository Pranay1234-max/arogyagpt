import api from '../api/axios';

const ChatService = {
    sendMessage: async (payload) => {
        try {
            // Handle both string message (old way) and object payload {message, image} (new way)
            const data = typeof payload === 'string' ? { message: payload } : payload;
            const response = await api.post('/chat/send', data);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    sendMessageGuest: async (payload) => {
        try {
            const data = typeof payload === 'string' ? { message: payload } : payload;
            const response = await api.post('/chat/guest', data);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    getHistory: async () => {
        try {
            const response = await api.get('/chat/history');
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    deleteChat: async (chatId) => {
        try {
            await api.delete(`/chat/history/${chatId}`);
        } catch (error) {
            throw error;
        }
    }
};

export default ChatService;
