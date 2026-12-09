import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DireccionclienteListPageRoutingModule } from './direccioncliente-list-routing.module';

import { DireccionclienteListPage } from './direccioncliente-list.page';
import { DireccionclienteFormPageModule } from '../direccioncliente-form/direccioncliente-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    DireccionclienteListPageRoutingModule,
    DireccionclienteFormPageModule
  ],
  declarations: [DireccionclienteListPage]
})
export class DireccionclienteListPageModule {}
