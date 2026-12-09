import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { MunicipiosService } from '../services/municipios';
import { environment } from '../../environments/environment';

interface Item {
  idmunicipio?: number;
  [key: string]: any;
}

@Component({
  selector: 'app-municipios-view',
  templateUrl: './municipios-view.page.html',
  styleUrls: ['./municipios-view.page.scss'],
  standalone: false,
})
export class MunicipiosViewPage implements OnInit {

  item: Item | null = null;
  mensajeError: string = '';

  constructor(
    private route: ActivatedRoute,
    private municipiosService: MunicipiosService,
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
      this.item = await firstValueFrom(this.municipiosService.detalle<Item>(Number(id)));
    } catch (error) {
      console.error('Error al cargar:', error);
      this.mensajeError = 'No se pudo cargar el registro. Revisa el ID, la conexión y los permisos de lectura.';
    } finally {
      await loading.dismiss();
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== 'idmunicipio');
  }

  abrirPagina(): void {
    if (!this.item) {
      return;
    }

    const url = `${environment.apiUrl}/items/municipios/${this.item['idmunicipio']}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
