import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TbmantenimientoFormPage } from './tbmantenimiento-form.page';
import { ToolbarModule } from '../components/toolbar/toolbar.module';

// El formulario se abre como modal desde tbmantenimiento-list, por eso este módulo
// no importa TbmantenimientoFormPageRoutingModule: su ruta '' chocaría con la del listado.
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    ToolbarModule
  ],
  declarations: [TbmantenimientoFormPage]
})
export class TbmantenimientoFormPageModule {}
