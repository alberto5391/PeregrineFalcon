import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Ruta base hacia tu API de Directus en Docker
  private baseUrl = 'http://localhost:8000/items';

  constructor(private http: HttpClient) { }

  // Método para obtener la lista de todos los envíos
  getEnvios(): Observable<any> {
    return this.http.get(`${this.baseUrl}/envios`);
  }
}