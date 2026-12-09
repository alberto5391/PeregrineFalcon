import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MunicipiosFormPage } from './municipios-form.page';

const routes: Routes = [
  {
    path: '',
    component: MunicipiosFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MunicipiosFormPageRoutingModule {}
