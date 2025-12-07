import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:4500/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getMe: () => api.get("/auth/me"),
};

// Events API
export const eventsAPI = {
  getEvents: (params) => api.get("/events", { params }),
  getEvent: (id) => api.get(`/events/${id}`),
  createEvent: (data) => api.post("/events", data),
  updateEvent: (id, data) => api.put(`/events/${id}`, data),
  deleteEvent: (id) => api.delete(`/events/${id}`),
  getAllEventsForAdmin: () => api.get("/events/admin/all"),
};

// Users API
export const usersAPI = {
  getUsers: () => api.get("/users"),
  createUser: (data) => api.post("/users", data),
  updateUserRole: (id, role) => api.put(`/users/${id}/role`, { role }),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

// Saved Events API
export const savedEventsAPI = {
  getSavedEvents: () => api.get("/saved-events"),
  saveEvent: (eventId) => api.post(`/saved-events/${eventId}`),
  unsaveEvent: (eventId) => api.delete(`/saved-events/${eventId}`),
};
