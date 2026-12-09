import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ChoferesListPageRoutingModule } from './choferes-list-routing.module';

import { ChoferesListPage } from './choferes-list.page';
import { ChoferesFormPageModule } from '../choferes-form/choferes-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    ChoferesListPageRoutingModule,
    ChoferesFormPageModule
  ],
  declarations: [ChoferesListPage]
})
export class ChoferesListPageModule {}
