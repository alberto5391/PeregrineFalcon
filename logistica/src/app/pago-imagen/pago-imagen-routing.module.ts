import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PagoImagenPage } from './pago-imagen.page';

const routes: Routes = [
  {
    path: '',
    component: PagoImagenPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagoImagenPageRoutingModule {}
