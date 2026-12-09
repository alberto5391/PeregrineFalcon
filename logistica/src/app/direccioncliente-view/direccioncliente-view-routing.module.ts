import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DireccionclienteViewPage } from './direccioncliente-view.page';

const routes: Routes = [
  {
    path: '',
    component: DireccionclienteViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DireccionclienteViewPageRoutingModule {}
