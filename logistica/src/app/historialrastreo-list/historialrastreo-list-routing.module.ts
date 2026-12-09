import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HistorialrastreoListPage } from './historialrastreo-list.page';

const routes: Routes = [
  {
    path: '',
    component: HistorialrastreoListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HistorialrastreoListPageRoutingModule {}
