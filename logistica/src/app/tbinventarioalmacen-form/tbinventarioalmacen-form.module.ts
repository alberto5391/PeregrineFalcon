import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TbinventarioalmacenFormPage } from './tbinventarioalmacen-form.page';
import { ToolbarModule } from '../components/toolbar/toolbar.module';

// El formulario se abre como modal desde tbinventarioalmacen-list, por eso este módulo
// no importa TbinventarioalmacenFormPageRoutingModule: su ruta '' chocaría con la del listado.
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    ToolbarModule
  ],
  declarations: [TbinventarioalmacenFormPage]
})
export class TbinventarioalmacenFormPageModule {}
