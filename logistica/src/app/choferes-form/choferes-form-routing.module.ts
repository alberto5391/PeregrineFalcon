import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ChoferesFormPage } from './choferes-form.page';

const routes: Routes = [
  {
    path: '',
    component: ChoferesFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChoferesFormPageRoutingModule {}
