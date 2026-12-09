import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ClientesListPageRoutingModule } from './clientes-list-routing.module';
import { ClientesListPage } from './clientes-list.page';
import { ClientesFormPageModule } from '../clientes-form/clientes-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    ClientesListPageRoutingModule,
    ClientesFormPageModule
  ],
  declarations: [ClientesListPage]
})
export class ClientesListPageModule {}