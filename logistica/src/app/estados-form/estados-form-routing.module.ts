import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EstadosFormPage } from './estados-form.page';

const routes: Routes = [
  {
    path: '',
    component: EstadosFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EstadosFormPageRoutingModule {}
