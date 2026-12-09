import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaquetesdetalleListPage } from './paquetesdetalle-list.page';

const routes: Routes = [
  {
    path: '',
    component: PaquetesdetalleListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaquetesdetalleListPageRoutingModule {}
