import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HistorialrastreoListPageRoutingModule } from './historialrastreo-list-routing.module';

import { HistorialrastreoListPage } from './historialrastreo-list.page';
import { HistorialrastreoFormPageModule } from '../historialrastreo-form/historialrastreo-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    HistorialrastreoListPageRoutingModule,
    HistorialrastreoFormPageModule
  ],
  declarations: [HistorialrastreoListPage]
})
export class HistorialrastreoListPageModule {}
