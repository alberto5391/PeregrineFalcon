import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IncidenciasViewPage } from './incidencias-view.page';

const routes: Routes = [
  {
    path: '',
    component: IncidenciasViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IncidenciasViewPageRoutingModule {}
