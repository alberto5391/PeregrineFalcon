import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IncidenciaImagenPage } from './incidencia-imagen.page';

const routes: Routes = [
  {
    path: '',
    component: IncidenciaImagenPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IncidenciaImagenPageRoutingModule {}
