import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FlotaImagenPage } from './flota-imagen.page';

const routes: Routes = [
  {
    path: '',
    component: FlotaImagenPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FlotaImagenPageRoutingModule {}
