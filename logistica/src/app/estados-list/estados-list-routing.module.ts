import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EstadosListPage } from './estados-list.page';

const routes: Routes = [
  {
    path: '',
    component: EstadosListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EstadosListPageRoutingModule {}
