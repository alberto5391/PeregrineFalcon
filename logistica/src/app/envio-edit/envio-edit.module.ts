import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EnvioEditPageRoutingModule } from './envio-edit-routing.module';

import { EnvioEditPage } from './envio-edit.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EnvioEditPageRoutingModule
  ],
  declarations: [EnvioEditPage]
})
export class EnvioEditPageModule {}
