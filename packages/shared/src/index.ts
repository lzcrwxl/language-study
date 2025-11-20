export const SHARED_CONSTANT = "Hello from shared";
// Add shared types here
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
