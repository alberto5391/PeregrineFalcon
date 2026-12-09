import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SucursalesListPage } from './sucursales-list.page';

const routes: Routes = [
  {
    path: '',
    component: SucursalesListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SucursalesListPageRoutingModule {}
