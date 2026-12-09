import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TbmantenimientoViewPage } from './tbmantenimiento-view.page';

const routes: Routes = [
  {
    path: '',
    component: TbmantenimientoViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TbmantenimientoViewPageRoutingModule {}
