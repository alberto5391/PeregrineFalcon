import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ChoferesViewPage } from './choferes-view.page';

const routes: Routes = [
  {
    path: '',
    component: ChoferesViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChoferesViewPageRoutingModule {}
