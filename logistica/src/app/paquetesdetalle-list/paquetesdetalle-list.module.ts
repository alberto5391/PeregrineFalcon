import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaquetesdetalleListPageRoutingModule } from './paquetesdetalle-list-routing.module';

import { PaquetesdetalleListPage } from './paquetesdetalle-list.page';
import { EnviosFormPageModule } from '../envios-form/envios-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    PaquetesdetalleListPageRoutingModule,
    EnviosFormPageModule
  ],
  declarations: [PaquetesdetalleListPage]
})
export class PaquetesdetalleListPageModule {}
