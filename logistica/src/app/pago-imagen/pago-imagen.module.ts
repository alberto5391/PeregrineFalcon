import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PagoImagenPageRoutingModule } from './pago-imagen-routing.module';

import { PagoImagenPage } from './pago-imagen.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PagoImagenPageRoutingModule
  ],
  declarations: [PagoImagenPage]
})
export class PagoImagenPageModule {}
