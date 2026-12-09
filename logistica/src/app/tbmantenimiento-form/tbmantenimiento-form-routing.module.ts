import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TbmantenimientoFormPage } from './tbmantenimiento-form.page';

const routes: Routes = [
  {
    path: '',
    component: TbmantenimientoFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TbmantenimientoFormPageRoutingModule {}
