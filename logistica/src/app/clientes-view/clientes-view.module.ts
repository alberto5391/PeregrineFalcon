import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ClientesViewPageRoutingModule } from './clientes-view-routing.module';

import { ClientesViewPage } from './clientes-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ClientesViewPageRoutingModule
  ],
  declarations: [ClientesViewPage]
})
export class ClientesViewPageModule {}
