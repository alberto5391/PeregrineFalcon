import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { TelefonoclienteService } from '../services/telefonocliente';
import { environment } from '../../environments/environment';

interface Item {
  idtelcli?: number;
  [key: string]: any;
}

@Component({
  selector: 'app-telefonocliente-view',
  templateUrl: './telefonocliente-view.page.html',
  styleUrls: ['./telefonocliente-view.page.scss'],
  standalone: false,
})
export class TelefonoclienteViewPage implements OnInit {

  item: Item | null = null;
  mensajeError: string = '';

  constructor(
    private route: ActivatedRoute,
    private telefonoclienteService: TelefonoclienteService,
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
      this.item = await firstValueFrom(this.telefonoclienteService.detalle<Item>(Number(id)));
    } catch (error) {
      console.error('Error al cargar:', error);
      this.mensajeError = 'No se pudo cargar el registro. Revisa el ID, la conexión y los permisos de lectura.';
    } finally {
      await loading.dismiss();
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== 'idtelcli');
  }

  abrirPagina(): void {
    if (!this.item) {
      return;
    }

    const url = `${environment.apiUrl}/items/telefonocliente/${this.item['idtelcli']}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
