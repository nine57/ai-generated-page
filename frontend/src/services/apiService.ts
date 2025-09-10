import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// API 응답 타입 정의
export interface HealthResponse {
  status: string;
  message: string;
  version: string;
}

type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export interface InfoResponse {
  name: string;
  version: string;
  description: string;
  endpoints: {
    health: string;
    info: string;
    admin: string;
  };
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터
apiClient.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// 응답 인터셉터
apiClient.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error);
    return Promise.reject(error);
  }
);

export const apiService = {
  // 헬스 체크
  getHealth: () => apiClient.get<HealthResponse>('/health/'),
  
  // API 정보
  getInfo: () => apiClient.get<InfoResponse>('/info/'),

  // 사진 목록
  getPhotos: (page: number = 1) => apiClient.get<Paginated<{ id: number; title: string; image: string; created_at: string }>>(`/photos/?page=${page}`),

  // 사진 업로드
  uploadPhoto: (file: File, title?: string) => {
    const formData = new FormData();
    if (title) formData.append('title', title);
    formData.append('image', file);
    return apiClient.post('/photos/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // 게시글
  listPosts: (page: number = 1) =>
    apiClient.get<Paginated<{ id: number; title: string; content: string; created_at: string }>>(`/posts/?page=${page}`),
  createPost: (title: string, content: string) => apiClient.post('/posts/', { title, content }),
  getPost: (id: number) => apiClient.get<{ id: number; title: string; content: string; created_at: string }>(`/posts/${id}/`),

  // 댓글
  listComments: (postId?: number, page: number = 1) => {
    const url = postId ? `/comments/?post=${postId}&page=${page}` : `/comments/?page=${page}`;
    return apiClient.get<Paginated<{ id: number; post: number; content: string; created_at: string }>>(url);
  },
  createComment: (post: number, content: string) => apiClient.post('/comments/', { post, content }),
};

export default apiClient;
