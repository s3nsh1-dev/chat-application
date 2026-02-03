// Shared types and constants for client–server API contract

export const API_BASE_PATH = "/api";

export interface Message {
  id: string;
  content: string;
  senderId: string;
  timestamp: string;
}

export interface SendMessageRequest {
  content: string;
  senderId: string;
}

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
}
