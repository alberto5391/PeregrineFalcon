import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EnvioImagenPage } from './envio-imagen.page';

const routes: Routes = [
  {
    path: '',
    component: EnvioImagenPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EnvioImagenPageRoutingModule {}
