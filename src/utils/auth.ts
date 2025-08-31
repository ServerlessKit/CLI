import axios, { AxiosInstance } from 'axios';
import chalk from 'chalk';

export class AuthManager {
  private client: AxiosInstance;
  private apiKey: string = '';
  private workspaceId: string = '';
  
  constructor() {
    this.client = axios.create({
      baseURL: 'https://api.serverlesskit.com',
      timeout: 30000,
      headers: {
        'User-Agent': 'ServerlessKit-CLI/1.0.0'
      }
    });
    
    // Add request interceptor for authentication
    this.client.interceptors.request.use((config) => {
      if (this.apiKey) {
        config.headers.Authorization = `Bearer ${this.apiKey}`;
      }
      return config;
    });
    
    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          console.error(chalk.red('❌ Authentication failed. Please check your API key.'));
        } else if (error.response?.status === 429) {
          console.error(chalk.yellow('⚠️  Rate limit exceeded. Please wait before retrying.'));
        }
        return Promise.reject(error);
      }
    );
  }
  
  setCredentials(apiKey: string, workspaceId: string) {
    this.apiKey = apiKey;
    this.workspaceId = workspaceId;
  }
  
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.client.get('/health');
      return response.data.status === 'healthy';
    } catch {
      return false;
    }
  }
  
  async validateCredentials(): Promise<boolean> {
    try {
      const response = await this.client.get(`/workspaces/${this.workspaceId}`);
      return response.status === 200;
    } catch {
      return false;
    }
  }
  
  getClient(): AxiosInstance {
    return this.client;
  }
  
  getWorkspaceId(): string {
    return this.workspaceId;
  }
}
