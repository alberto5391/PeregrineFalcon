import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TbinventarioalmacenViewPage } from './tbinventarioalmacen-view.page';

const routes: Routes = [
  {
    path: '',
    component: TbinventarioalmacenViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TbinventarioalmacenViewPageRoutingModule {}
