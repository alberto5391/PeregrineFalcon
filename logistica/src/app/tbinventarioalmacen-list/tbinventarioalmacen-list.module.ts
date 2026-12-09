import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TbinventarioalmacenListPageRoutingModule } from './tbinventarioalmacen-list-routing.module';

import { TbinventarioalmacenListPage } from './tbinventarioalmacen-list.page';
import { TbinventarioalmacenFormPageModule } from '../tbinventarioalmacen-form/tbinventarioalmacen-form.module';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PaginacionModule } from '../components/paginacion/paginacion.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ToolbarModule,
    PaginacionModule,
    TbinventarioalmacenListPageRoutingModule,
    TbinventarioalmacenFormPageModule
  ],
  declarations: [TbinventarioalmacenListPage]
})
export class TbinventarioalmacenListPageModule {}
