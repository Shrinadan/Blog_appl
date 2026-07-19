import api from './axiosConfig';

export const authAPI = {
    login: (email, password) => api.post('/api/v1/auth/login', { email, password }),
    register: (userData) => api.post('/api/v1/auth/register', userData),
};

export const userAPI = {
    getAll: () => api.get('/api/users/'),
    getById: (id) => api.get(`/api/users/${id}`),
    update: (id, data) => api.put(`/api/users/${id}`, data),
    delete: (id) => api.delete(`/api/users/${id}`),
};

export const categoryAPI = {
    getAll: () => api.get('/api/v1/categories/'),
    getById: (id) => api.get(`/api/v1/categories/${id}`),
    create: (data) => api.post('/api/v1/categories/', data),
    update: (id, data) => api.put(`/api/v1/categories/${id}`, data),
    delete: (id) => api.delete(`/api/v1/categories/${id}`),
};

export const postAPI = {
    getAll: (pageNumber = 0, pageSize = 6, sortBy = 'addedDate', sortDir = 'desc') =>
        api.get('/api/posts', { params: { pageNumber, pageSize, sortBy, sortDir } }),
    getById: (id) => api.get(`/api/posts/${id}`),
    create: (userId, categoryId, data) =>
        api.post(`/api/user/${userId}/category/${categoryId}/posts`, data),
    update: (id, data) => api.put(`/api/posts/${id}`, data),
    delete: (id) => api.delete(`/api/posts/${id}`),
    getByUser: (userId) => api.get(`/api/user/${userId}/posts`),
    // 🔥 YEH SAHI HAI – backend endpoint `/api/category/{categoryId}/posts`
    getByCategory: (categoryId) => api.get(`/api/category/${categoryId}/posts`),
    search: (keyword) => api.get(`/api/posts/search/${keyword}`),
    uploadImage: (postId, formData) =>
        api.post(`/api/post/image/upload/${postId}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        }),
    getImageUrl: (imageName) => `http://localhost:8080/api/post/image/${imageName}`,
};

export const commentAPI = {
    create: (postId, data) => api.post(`/comment/post/${postId}/comments`, data),
    delete: (commentId) => api.delete(`/comment/comments/${commentId}`),
};