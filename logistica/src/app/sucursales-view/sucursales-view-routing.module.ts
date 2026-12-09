import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SucursalesViewPage } from './sucursales-view.page';

const routes: Routes = [
  {
    path: '',
    component: SucursalesViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SucursalesViewPageRoutingModule {}
