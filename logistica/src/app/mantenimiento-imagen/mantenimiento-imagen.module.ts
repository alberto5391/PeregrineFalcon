import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MantenimientoImagenPageRoutingModule } from './mantenimiento-imagen-routing.module';

import { MantenimientoImagenPage } from './mantenimiento-imagen.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MantenimientoImagenPageRoutingModule
  ],
  declarations: [MantenimientoImagenPage]
})
export class MantenimientoImagenPageModule {}
