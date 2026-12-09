#!/usr/bin/env python3
import os

# Mapeo de tablas con sus ID fields
tables = {
    'choferes': 'idchofer',
    'estados': 'idestado',
    'municipios': 'idmunicipio',
    'telefonocliente': 'idtelefonocliente',
    'flotas': 'idflotas',
    'direccioncliente': 'iddireccion',
    'incidencias': 'idincidencia',
    'pagos': 'idpago',
    'paquetesdetalle': 'idpaquete',
    'sucursales': 'idsucursal',
    'tbinventarioalmacen': 'idinventario',
    'tbmantenimiento': 'idmantenimiento',
    'historialrastreo': 'idhistorial',
}

basedir = r'C:\aplicaciones moviles\docker\logistica\src\app'

for table_name, id_field in tables.items():
    component_name = table_name
    view_dir = os.path.join(basedir, f'{table_name}-view')
    
    if not os.path.exists(view_dir):
        print(f'Dir not found: {view_dir}')
        continue
    
    # Update TypeScript
    ts_file = os.path.join(view_dir, f'{table_name}-view.page.ts')
    
    # Create the content with proper template syntax
    ts_content = '''import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import axios from 'axios';
import { environment } from '../../environments/environment';

interface Item {
  __ID_FIELD__?: number;
  [key: string]: any;
}

@Component({
  selector: 'app-__TABLE__-view',
  templateUrl: './__TABLE__-view.page.html',
  styleUrls: ['./__TABLE__-view.page.scss'],
  standalone: false,
})
export class __COMPONENT__ViewPage implements OnInit {

  item: Item | null = null;
  mensajeError: string = '';

  constructor(
    private route: ActivatedRoute,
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
      const response = await axios.get<{ data: Item }>(
        `${environment.apiUrl}/items/__TABLE__/${encodeURIComponent(id)}`
      );

      this.item = response.data.data;
    } catch (error) {
      console.error('Error al cargar:', error);
      this.mensajeError = 'No se pudo cargar el registro. Revisa el ID, la conexión y los permisos de lectura.';
    } finally {
      await loading.dismiss();
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== '__ID_FIELD__');
  }

  abrirPagina(): void {
    if (!this.item) {
      return;
    }

    const url = `${environment.apiUrl}/items/__TABLE__/${this.item['__ID_FIELD__']}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
'''
    
    # Replace placeholders
    ts_content = ts_content.replace('__TABLE__', table_name)
    ts_content = ts_content.replace('__ID_FIELD__', id_field)
    
    # Create component name with proper casing
    comp_parts = []
    for part in component_name.split(''):
        if comp_parts:
            comp_parts.append(part.capitalize())
        else:
            comp_parts.append(part)
    
    component_class = ''.join([p.capitalize() for p in component_name.replace('-', ' ').split()])
    ts_content = ts_content.replace('__COMPONENT__', component_name.replace('-', ' ').title().replace(' ', ''))
    
    with open(ts_file, 'w', encoding='utf-8') as f:
        f.write(ts_content)
    print(f'✅ {table_name}')

print('All TypeScript files updated!')
