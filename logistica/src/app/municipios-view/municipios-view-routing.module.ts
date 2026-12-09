import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MunicipiosViewPage } from './municipios-view.page';

const routes: Routes = [
  {
    path: '',
    component: MunicipiosViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MunicipiosViewPageRoutingModule {}
