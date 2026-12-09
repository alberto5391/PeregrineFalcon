import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DireccionclienteFormPage } from './direccioncliente-form.page';

const routes: Routes = [
  {
    path: '',
    component: DireccionclienteFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DireccionclienteFormPageRoutingModule {}
