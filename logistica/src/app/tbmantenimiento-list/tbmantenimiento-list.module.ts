import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TbmantenimientoListPageRoutingModule } from './tbmantenimiento-list-routing.module';

import { TbmantenimientoListPage } from './tbmantenimiento-list.page';
import { TbmantenimientoFormPageModule } from '../tbmantenimiento-form/tbmantenimiento-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    TbmantenimientoListPageRoutingModule,
    TbmantenimientoFormPageModule
  ],
  declarations: [TbmantenimientoListPage]
})
export class TbmantenimientoListPageModule {}
