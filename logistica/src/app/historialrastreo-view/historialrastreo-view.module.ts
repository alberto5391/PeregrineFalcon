import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HistorialrastreoViewPageRoutingModule } from './historialrastreo-view-routing.module';

import { HistorialrastreoViewPage } from './historialrastreo-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HistorialrastreoViewPageRoutingModule
  ],
  declarations: [HistorialrastreoViewPage]
})
export class HistorialrastreoViewPageModule {}
