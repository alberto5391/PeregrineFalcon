import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EnvioDetallePageRoutingModule } from './envio-detalle-routing.module';

import { EnvioDetallePage } from './envio-detalle.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EnvioDetallePageRoutingModule
  ],
  declarations: [EnvioDetallePage]
})
export class EnvioDetallePageModule {}
