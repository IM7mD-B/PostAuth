import api from "./axiosInstance";

const apiRequests = {
    //get
    getUsers: () => api.get(),

    //post register
    registerUser: (email, password) =>
        api.post('/auth/register', { email, password }),

    // post login
    loginUser: (username, password) =>
        api.post('/auth/login', { username, password })
}

export default apiRequests;