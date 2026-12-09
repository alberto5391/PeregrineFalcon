import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TbinventarioalmacenFormPage } from './tbinventarioalmacen-form.page';

const routes: Routes = [
  {
    path: '',
    component: TbinventarioalmacenFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TbinventarioalmacenFormPageRoutingModule {}
