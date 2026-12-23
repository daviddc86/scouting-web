import { InjectionToken } from '@angular/core';

export interface ApiResponse<T> {
  data: T;
  meta?: { total?: number };
}

export const API_URL = new InjectionToken<string>('API_URL', {
  providedIn: 'root',
  factory: () => '/api/v1',
});
