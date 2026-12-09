import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaquetesdetalleViewPage } from './paquetesdetalle-view.page';

const routes: Routes = [
  {
    path: '',
    component: PaquetesdetalleViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaquetesdetalleViewPageRoutingModule {}
