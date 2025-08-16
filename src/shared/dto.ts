/**
 * Shared Data Transfer Objects (DTOs) and response interfaces.
 */
export interface HealthResponse {
  status: string;
}

export interface UserDTO {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}
