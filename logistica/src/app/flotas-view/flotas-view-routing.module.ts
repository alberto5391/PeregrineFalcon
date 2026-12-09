import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FlotasViewPage } from './flotas-view.page';

const routes: Routes = [
  {
    path: '',
    component: FlotasViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FlotasViewPageRoutingModule {}
