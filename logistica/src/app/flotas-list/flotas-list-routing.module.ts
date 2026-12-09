import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FlotasListPage } from './flotas-list.page';

const routes: Routes = [
  {
    path: '',
    component: FlotasListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FlotasListPageRoutingModule {}
