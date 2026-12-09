import { Injectable } from '@angular/core';
import { defer, map, Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

export interface Opcion {
  id: number;
  etiqueta: string;
}

// Opciones para los ion-select de las llaves foráneas de los formularios.
@Injectable({ providedIn: 'root' })
export class CatalogosService {
  constructor(private auth: AuthService) {}

  opciones(coleccion: string, campoId: string, camposEtiqueta: string[]): Observable<Opcion[]> {
    return defer(() => this.auth.cliente.get<{ data: Record<string, any>[] }>(
      `${environment.apiUrl}/items/${coleccion}`,
      { params: { fields: [campoId, ...camposEtiqueta].join(','), limit: -1, sort: campoId } }
    )).pipe(map(response => response.data.data.map((item) => ({
      id: item[campoId],
      etiqueta: `#${item[campoId]} - ${camposEtiqueta.map((c) => item[c] ?? '').join(' ')}`
    }))));
  }
}
