import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DireccionclienteViewPageRoutingModule } from './direccioncliente-view-routing.module';

import { DireccionclienteViewPage } from './direccioncliente-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DireccionclienteViewPageRoutingModule
  ],
  declarations: [DireccionclienteViewPage]
})
export class DireccionclienteViewPageModule {}
