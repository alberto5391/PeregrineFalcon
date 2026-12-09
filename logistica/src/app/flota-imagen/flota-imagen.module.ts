import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FlotaImagenPageRoutingModule } from './flota-imagen-routing.module';

import { FlotaImagenPage } from './flota-imagen.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FlotaImagenPageRoutingModule
  ],
  declarations: [FlotaImagenPage]
})
export class FlotaImagenPageModule {}
