import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SucursalesViewPageRoutingModule } from './sucursales-view-routing.module';

import { SucursalesViewPage } from './sucursales-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SucursalesViewPageRoutingModule
  ],
  declarations: [SucursalesViewPage]
})
export class SucursalesViewPageModule {}
