import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MunicipiosListPage } from './municipios-list.page';

const routes: Routes = [
  {
    path: '',
    component: MunicipiosListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MunicipiosListPageRoutingModule {}
