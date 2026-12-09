import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { PaquetesdetalleService } from '../services/paquetesdetalle';
import { environment } from '../../environments/environment';

interface Item {
  idpaquete?: number;
  [key: string]: any;
}

@Component({
  selector: 'app-paquetesdetalle-view',
  templateUrl: './paquetesdetalle-view.page.html',
  styleUrls: ['./paquetesdetalle-view.page.scss'],
  standalone: false,
})
export class PaquetesdetalleViewPage implements OnInit {

  item: Item | null = null;
  mensajeError: string = '';

  constructor(
    private route: ActivatedRoute,
    private paquetesdetalleService: PaquetesdetalleService,
    private loading: LoadingController
  ) {}

  ngOnInit(): void {
    this.cargarItem();
  }

  async cargarItem(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id');

    this.item = null;
    this.mensajeError = '';

    if (!id) {
      this.mensajeError = 'No se recibió el ID del registro.';
      return;
    }

    const loading = await this.loading.create({
      message: 'Cargando...',
      spinner: 'bubbles',
    });

    await loading.present();

    try {
      this.item = await firstValueFrom(this.paquetesdetalleService.detalle<Item>(Number(id)));
    } catch (error) {
      console.error('Error al cargar:', error);
      this.mensajeError = 'No se pudo cargar el registro. Revisa el ID, la conexión y los permisos de lectura.';
    } finally {
      await loading.dismiss();
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== 'idpaquete');
  }

  abrirPagina(): void {
    if (!this.item) {
      return;
    }

    const url = `${environment.apiUrl}/items/paquetesdetalle/${this.item['idpaquete']}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
