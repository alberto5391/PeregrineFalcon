import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FlotasListPageRoutingModule } from './flotas-list-routing.module';

import { FlotasListPage } from './flotas-list.page';
import { FlotasFormPageModule } from '../flotas-form/flotas-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    FlotasListPageRoutingModule,
    FlotasFormPageModule
  ],
  declarations: [FlotasListPage]
})
export class FlotasListPageModule {}
