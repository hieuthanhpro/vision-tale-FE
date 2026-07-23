import axios, { AxiosInstance } from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data: { email: string; password: string; name: string }) =>
    api.post("/api/v1/auth/register", data),
  login: (data: { email: string; password: string }) =>
    api.post("/api/v1/auth/login", data),
  getProfile: () => api.get("/api/v1/auth/me"),
  updateProfile: (data: any) => api.put("/api/v1/auth/me", data),
};

// Projects APIs
export const projectsAPI = {
  list: () => api.get("/api/v1/projects"),
  create: (data: any) => api.post("/api/v1/projects", data),
  get: (id: string) => api.get(`/api/v1/projects/${id}`),
  update: (id: string, data: any) => api.put(`/api/v1/projects/${id}`, data),
  delete: (id: string) => api.delete(`/api/v1/projects/${id}`),
  listVideos: (id: string) => api.get(`/api/v1/projects/${id}/videos`),
  renderVideo: (id: string) => api.post(`/api/v1/projects/${id}/render`),
};

// Chapters APIs
export const chaptersAPI = {
  get: (projectId: string, chapterId: string) =>
    api.get(`/api/v1/chapters/${chapterId}`, { params: { project_id: projectId } }),
  updateStoryboard: (chapterId: string, data: any) =>
    api.put(`/api/v1/chapters/${chapterId}/storyboard`, data),
  extractText: (chapterId: string) =>
    api.get(`/api/v1/chapters/${chapterId}/text`),
};

// Media APIs
export const mediaAPI = {
  generateImage: (data: any) => api.post("/api/v1/media/image", data),
  generateVoiceover: (data: any) => api.post("/api/v1/media/voiceover", data),
  getSceneCard: (sceneId: string) =>
    api.get(`/api/v1/media/scene-card/${sceneId}`),
};

// Seradiel (AI Agent) APIs
export const seradielAPI = {
  chat: (data: any) => api.post("/api/v1/seradiel/chat", data),
  suggestContinuation: (projectId: string) =>
    api.post(`/api/v1/seradiel/suggest/${projectId}`),
  draftWorkflow: (data: any) => api.post("/api/v1/seradiel/draft", data),
};

// Tasks APIs
export const tasksAPI = {
  getStatus: (taskId: string) => api.get(`/api/v1/tasks/${taskId}`),
  cancel: (taskId: string) => api.delete(`/api/v1/tasks/${taskId}`),
};

export default api;
