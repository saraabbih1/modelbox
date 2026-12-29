import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Model } from '../models/model';
import { Provider } from '../models/provider';

@Injectable({
  providedIn: 'root',
})
export class ModelService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000';

  getModels(): Observable<Model[]> {
    return this.http.get<Model[]>(`${this.apiUrl}/models`);
  }

  getProviders(): Observable<Provider[]> {
    return this.http.get<Provider[]>(`${this.apiUrl}/providers`);
  }

  getModelById(id: string): Observable<Model> {
    return this.http.get<Model>(`${this.apiUrl}/models/${id}`);
  }
}
