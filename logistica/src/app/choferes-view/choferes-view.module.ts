import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ChoferesViewPageRoutingModule } from './choferes-view-routing.module';

import { ChoferesViewPage } from './choferes-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ChoferesViewPageRoutingModule
  ],
  declarations: [ChoferesViewPage]
})
export class ChoferesViewPageModule {}
