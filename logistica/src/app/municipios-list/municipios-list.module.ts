import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MunicipiosListPageRoutingModule } from './municipios-list-routing.module';

import { MunicipiosListPage } from './municipios-list.page';
import { MunicipiosFormPageModule } from '../municipios-form/municipios-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    MunicipiosListPageRoutingModule,
    MunicipiosFormPageModule
  ],
  declarations: [MunicipiosListPage]
})
export class MunicipiosListPageModule {}
