import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IncidenciaImagenPageRoutingModule } from './incidencia-imagen-routing.module';

import { IncidenciaImagenPage } from './incidencia-imagen.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IncidenciaImagenPageRoutingModule
  ],
  declarations: [IncidenciaImagenPage]
})
export class IncidenciaImagenPageModule {}
