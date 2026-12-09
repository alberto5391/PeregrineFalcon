import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TbmantenimientoViewPageRoutingModule } from './tbmantenimiento-view-routing.module';

import { TbmantenimientoViewPage } from './tbmantenimiento-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TbmantenimientoViewPageRoutingModule
  ],
  declarations: [TbmantenimientoViewPage]
})
export class TbmantenimientoViewPageModule {}
