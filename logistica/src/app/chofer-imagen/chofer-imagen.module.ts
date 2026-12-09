import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ChoferImagenPageRoutingModule } from './chofer-imagen-routing.module';

import { ChoferImagenPage } from './chofer-imagen.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ChoferImagenPageRoutingModule
  ],
  declarations: [ChoferImagenPage]
})
export class ChoferImagenPageModule {}
