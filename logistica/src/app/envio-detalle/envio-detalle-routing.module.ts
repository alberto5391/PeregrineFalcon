import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EnvioDetallePage } from './envio-detalle.page';

const routes: Routes = [
  {
    path: '',
    component: EnvioDetallePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EnvioDetallePageRoutingModule {}
