import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FlotasViewPageRoutingModule } from './flotas-view-routing.module';

import { FlotasViewPage } from './flotas-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FlotasViewPageRoutingModule
  ],
  declarations: [FlotasViewPage]
})
export class FlotasViewPageModule {}
