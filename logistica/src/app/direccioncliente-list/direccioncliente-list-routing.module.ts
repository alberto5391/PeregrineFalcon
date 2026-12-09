import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DireccionclienteListPage } from './direccioncliente-list.page';

const routes: Routes = [
  {
    path: '',
    component: DireccionclienteListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DireccionclienteListPageRoutingModule {}
