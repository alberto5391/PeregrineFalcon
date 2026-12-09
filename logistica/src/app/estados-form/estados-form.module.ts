import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EstadosFormPage } from './estados-form.page';
import { ToolbarModule } from '../components/toolbar/toolbar.module';

// El formulario se abre como modal desde estados-list, por eso este módulo
// no importa EstadosFormPageRoutingModule: su ruta '' chocaría con la del listado.
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    ToolbarModule
  ],
  declarations: [EstadosFormPage]
})
export class EstadosFormPageModule {}
