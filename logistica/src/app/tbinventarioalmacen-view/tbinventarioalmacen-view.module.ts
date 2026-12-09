import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TbinventarioalmacenViewPageRoutingModule } from './tbinventarioalmacen-view-routing.module';

import { TbinventarioalmacenViewPage } from './tbinventarioalmacen-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TbinventarioalmacenViewPageRoutingModule
  ],
  declarations: [TbinventarioalmacenViewPage]
})
export class TbinventarioalmacenViewPageModule {}
