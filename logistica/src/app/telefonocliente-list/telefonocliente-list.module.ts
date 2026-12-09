import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TelefonoclienteListPageRoutingModule } from './telefonocliente-list-routing.module';

import { TelefonoclienteListPage } from './telefonocliente-list.page';
import { TelefonoclienteFormPageModule } from '../telefonocliente-form/telefonocliente-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    TelefonoclienteListPageRoutingModule,
    TelefonoclienteFormPageModule
  ],
  declarations: [TelefonoclienteListPage]
})
export class TelefonoclienteListPageModule {}
