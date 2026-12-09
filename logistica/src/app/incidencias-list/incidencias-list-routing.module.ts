import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IncidenciasListPage } from './incidencias-list.page';

const routes: Routes = [
  {
    path: '',
    component: IncidenciasListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IncidenciasListPageRoutingModule {}
