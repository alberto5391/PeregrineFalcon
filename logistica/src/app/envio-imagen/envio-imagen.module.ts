import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EnvioImagenPageRoutingModule } from './envio-imagen-routing.module';

import { EnvioImagenPage } from './envio-imagen.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EnvioImagenPageRoutingModule
  ],
  declarations: [EnvioImagenPage]
})
export class EnvioImagenPageModule {}
