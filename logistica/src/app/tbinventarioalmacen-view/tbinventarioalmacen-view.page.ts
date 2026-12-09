import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { TbinventarioalmacenService } from '../services/tbinventarioalmacen';
import { environment } from '../../environments/environment';

interface Item {
  idinventario?: number;
  [key: string]: any;
}

@Component({
  selector: 'app-tbinventarioalmacen-view',
  templateUrl: './tbinventarioalmacen-view.page.html',
  styleUrls: ['./tbinventarioalmacen-view.page.scss'],
  standalone: false,
})
export class TbinventarioalmacenViewPage implements OnInit {

  item: Item | null = null;
  mensajeError: string = '';

  constructor(
    private route: ActivatedRoute,
    private tbinventarioalmacenService: TbinventarioalmacenService,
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
      this.item = await firstValueFrom(this.tbinventarioalmacenService.detalle<Item>(Number(id)));
    } catch (error) {
      console.error('Error al cargar:', error);
      this.mensajeError = 'No se pudo cargar el registro. Revisa el ID, la conexión y los permisos de lectura.';
    } finally {
      await loading.dismiss();
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== 'idinventario');
  }

  abrirPagina(): void {
    if (!this.item) {
      return;
    }

    const url = `${environment.apiUrl}/items/tbinventarioalmacen/${this.item['idinventario']}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
