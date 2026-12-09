import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EnvioFormPageRoutingModule } from './envio-form-routing.module';

import { EnvioFormPage } from './envio-form.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EnvioFormPageRoutingModule
  ],
  declarations: [EnvioFormPage]
})
export class EnvioFormPageModule {}
