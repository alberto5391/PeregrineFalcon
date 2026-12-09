import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SucursalesFormPage } from './sucursales-form.page';

const routes: Routes = [
  {
    path: '',
    component: SucursalesFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SucursalesFormPageRoutingModule {}
