import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FlotasFormPage } from './flotas-form.page';
import { ToolbarModule } from '../components/toolbar/toolbar.module';

// El formulario se abre como modal desde flotas-list, por eso este módulo
// no importa FlotasFormPageRoutingModule: su ruta '' chocaría con la del listado.
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    ToolbarModule
  ],
  declarations: [FlotasFormPage]
})
export class FlotasFormPageModule {}
