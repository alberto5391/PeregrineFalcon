import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TbinventarioalmacenListPage } from './tbinventarioalmacen-list.page';

const routes: Routes = [
  {
    path: '',
    component: TbinventarioalmacenListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TbinventarioalmacenListPageRoutingModule {}
