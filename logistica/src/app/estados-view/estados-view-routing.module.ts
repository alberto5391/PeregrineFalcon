import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EstadosViewPage } from './estados-view.page';

const routes: Routes = [
  {
    path: '',
    component: EstadosViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EstadosViewPageRoutingModule {}
