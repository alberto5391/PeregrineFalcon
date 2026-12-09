import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SucursalesListPageRoutingModule } from './sucursales-list-routing.module';

import { SucursalesListPage } from './sucursales-list.page';
import { SucursalesFormPageModule } from '../sucursales-form/sucursales-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    SucursalesListPageRoutingModule,
    SucursalesFormPageModule
  ],
  declarations: [SucursalesListPage]
})
export class SucursalesListPageModule {}
