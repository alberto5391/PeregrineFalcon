import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EnviosListPageRoutingModule } from './envios-list-routing.module';

import { EnviosListPage } from './envios-list.page';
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
    EnviosListPageRoutingModule,
    EnviosFormPageModule
  ],
  declarations: [EnviosListPage]
})
export class EnviosListPageModule {}
