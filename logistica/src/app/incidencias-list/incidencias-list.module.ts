import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IncidenciasListPageRoutingModule } from './incidencias-list-routing.module';

import { IncidenciasListPage } from './incidencias-list.page';
import { IncidenciasFormPageModule } from '../incidencias-form/incidencias-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    IncidenciasListPageRoutingModule,
    IncidenciasFormPageModule
  ],
  declarations: [IncidenciasListPage]
})
export class IncidenciasListPageModule {}
