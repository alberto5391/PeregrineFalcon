import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TelefonoclienteViewPageRoutingModule } from './telefonocliente-view-routing.module';

import { TelefonoclienteViewPage } from './telefonocliente-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TelefonoclienteViewPageRoutingModule
  ],
  declarations: [TelefonoclienteViewPage]
})
export class TelefonoclienteViewPageModule {}
