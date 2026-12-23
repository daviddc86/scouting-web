import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Player } from '../models/player.model';
import { API_URL, ApiResponse } from './api.config';

@Injectable({ providedIn: 'root' })
export class PlayersApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_URL);

  list(): Observable<Player[]> {
    return this.http
      .get<ApiResponse<Player[]>>(`${this.baseUrl}/players`)
      .pipe(map((res) => res.data));
  }
}
