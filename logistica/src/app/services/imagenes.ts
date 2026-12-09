import { Injectable } from '@angular/core';
import { AuthService } from './auth';

@Injectable({ providedIn: 'root' })
export class ImagenesService {
  constructor(private auth: AuthService) {}

  async subir(archivo: File): Promise<string> {
    const datos = new FormData();
    datos.append('file', archivo);
    const response = await this.auth.cliente.post<{ data: { id: string } }>('/files', datos);
    return response.data.data.id;
  }

  // tamano: lado en px para pedir a Directus una miniatura recortada (más ligera para listados).
  async obtener(id: string, tamano?: number): Promise<Blob> {
    const params = tamano ? { width: tamano, height: tamano, fit: 'cover' } : undefined;
    const response = await this.auth.cliente.get<Blob>('/assets/' + id, { responseType: 'blob', params });
    return response.data;
  }
}
