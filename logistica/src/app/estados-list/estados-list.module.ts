import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EstadosListPageRoutingModule } from './estados-list-routing.module';

import { EstadosListPage } from './estados-list.page';
import { EstadosFormPageModule } from '../estados-form/estados-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    EstadosListPageRoutingModule,
    EstadosFormPageModule
  ],
  declarations: [EstadosListPage]
})
export class EstadosListPageModule {}
