import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HistorialrastreoViewPage } from './historialrastreo-view.page';

const routes: Routes = [
  {
    path: '',
    component: HistorialrastreoViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HistorialrastreoViewPageRoutingModule {}
