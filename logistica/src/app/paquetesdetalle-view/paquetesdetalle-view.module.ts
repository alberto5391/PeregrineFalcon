import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaquetesdetalleViewPageRoutingModule } from './paquetesdetalle-view-routing.module';

import { PaquetesdetalleViewPage } from './paquetesdetalle-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaquetesdetalleViewPageRoutingModule
  ],
  declarations: [PaquetesdetalleViewPage]
})
export class PaquetesdetalleViewPageModule {}
