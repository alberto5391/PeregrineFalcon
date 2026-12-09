import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IncidenciasViewPageRoutingModule } from './incidencias-view-routing.module';

import { IncidenciasViewPage } from './incidencias-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IncidenciasViewPageRoutingModule
  ],
  declarations: [IncidenciasViewPage]
})
export class IncidenciasViewPageModule {}
