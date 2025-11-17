import axios, { AxiosInstance, AxiosError } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

class APIClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: `${API_URL}/api/v1`,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as any;

        // If 401 and not already retrying, try to refresh token
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshToken = this.getRefreshToken();
            if (refreshToken) {
              const { data } = await axios.post(
                `${API_URL}/api/v1/auth/refresh`,
                { refreshToken }
              );

              this.setTokens(data.data.tokens);

              // Retry original request
              originalRequest.headers.Authorization = `Bearer ${data.data.tokens.accessToken}`;
              return this.client(originalRequest);
            }
          } catch (refreshError) {
            // Refresh failed, logout
            this.clearTokens();
            if (typeof window !== 'undefined') {
              window.location.href = '/auth/login';
            }
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // Token management
  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('accessToken');
  }

  private getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('refreshToken');
  }

  setTokens(tokens: { accessToken: string; refreshToken: string }): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('accessToken', tokens.accessToken);
    localStorage.setItem('refreshToken', tokens.refreshToken);
  }

  clearTokens(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  // Auth endpoints
  async register(data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    country?: string;
    role?: 'CLIENT' | 'BUILDER';
    company?: string;
    companySize?: string;
    industry?: string;
  }) {
    const response = await this.client.post('/auth/register', data);
    if (response.data.data.tokens) {
      this.setTokens(response.data.data.tokens);
    }
    return response.data;
  }

  async login(email: string, password: string) {
    const response = await this.client.post('/auth/login', { email, password });
    if (response.data.data.tokens) {
      this.setTokens(response.data.data.tokens);
    }
    return response.data;
  }

  async logout() {
    try {
      await this.client.post('/auth/logout');
    } finally {
      this.clearTokens();
    }
  }

  async getCurrentUser() {
    const response = await this.client.get('/auth/me');
    return response.data;
  }

  async forgotPassword(email: string) {
    const response = await this.client.post('/auth/forgot-password', { email });
    return response.data;
  }

  // Agent endpoints
  async listAgents(params?: {
    category?: string;
    search?: string;
    sort?: string;
    order?: string;
    page?: number;
    limit?: number;
    featured?: boolean;
  }) {
    const response = await this.client.get('/agents', { params });
    return response.data;
  }

  async getAgent(identifier: string) {
    const response = await this.client.get(`/agents/${identifier}`);
    return response.data;
  }

  async createAgent(data: any) {
    const response = await this.client.post('/agents', data);
    return response.data;
  }

  async updateAgent(agentId: string, data: any) {
    const response = await this.client.put(`/agents/${agentId}`, data);
    return response.data;
  }

  async deleteAgent(agentId: string) {
    const response = await this.client.delete(`/agents/${agentId}`);
    return response.data;
  }

  async publishAgent(agentId: string) {
    const response = await this.client.post(`/agents/${agentId}/publish`);
    return response.data;
  }

  async chatWithAgent(agentId: string, message: string, conversationId?: string) {
    const response = await this.client.post(`/agents/${agentId}/chat`, {
      message,
      conversationId,
    });
    return response.data;
  }

  async getAgentReviews(agentId: string, page = 1, limit = 10) {
    const response = await this.client.get(`/agents/${agentId}/reviews`, {
      params: { page, limit },
    });
    return response.data;
  }

  async addAgentReview(agentId: string, data: { rating: number; title?: string; comment?: string }) {
    const response = await this.client.post(`/agents/${agentId}/reviews`, data);
    return response.data;
  }

  // Deployment endpoints
  async listDeployments() {
    const response = await this.client.get('/deployments');
    return response.data;
  }

  async getDeployment(deploymentId: string) {
    const response = await this.client.get(`/deployments/${deploymentId}`);
    return response.data;
  }

  async createDeployment(data: any) {
    const response = await this.client.post('/deployments', data);
    return response.data;
  }

  async updateDeployment(deploymentId: string, data: any) {
    const response = await this.client.put(`/deployments/${deploymentId}`, data);
    return response.data;
  }

  async deleteDeployment(deploymentId: string) {
    const response = await this.client.delete(`/deployments/${deploymentId}`);
    return response.data;
  }

  // Analytics endpoints
  async getAnalyticsOverview(params?: { from?: string; to?: string }) {
    const response = await this.client.get('/analytics/overview', { params });
    return response.data;
  }

  async getAgentAnalytics(agentId: string) {
    const response = await this.client.get(`/analytics/agents/${agentId}`);
    return response.data;
  }

  async getRevenueAnalytics() {
    const response = await this.client.get('/analytics/revenue');
    return response.data;
  }

  // Payment endpoints
  async createSubscription(agentId: string, planType: string, paymentMethod: string) {
    const response = await this.client.post('/payments/subscribe', {
      agentId,
      planType,
      paymentMethod,
    });
    return response.data;
  }

  async getPaymentHistory(page = 1, limit = 10) {
    const response = await this.client.get('/payments/history', {
      params: { page, limit },
    });
    return response.data;
  }
}

export const apiClient = new APIClient();
export default apiClient;
