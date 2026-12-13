
export interface ApiResponseDto<T> {
  status: 'success' | 'error';
  message: string;
  data: T | null;
}
