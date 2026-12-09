import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HistorialrastreoFormPage } from './historialrastreo-form.page';

const routes: Routes = [
  {
    path: '',
    component: HistorialrastreoFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HistorialrastreoFormPageRoutingModule {}
