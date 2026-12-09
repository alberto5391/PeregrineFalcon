import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FlotasFormPage } from './flotas-form.page';

const routes: Routes = [
  {
    path: '',
    component: FlotasFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FlotasFormPageRoutingModule {}
