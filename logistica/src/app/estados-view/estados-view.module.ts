import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EstadosViewPageRoutingModule } from './estados-view-routing.module';

import { EstadosViewPage } from './estados-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EstadosViewPageRoutingModule
  ],
  declarations: [EstadosViewPage]
})
export class EstadosViewPageModule {}
