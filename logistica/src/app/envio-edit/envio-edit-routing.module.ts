import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EnvioEditPage } from './envio-edit.page';

const routes: Routes = [
  {
    path: '',
    component: EnvioEditPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EnvioEditPageRoutingModule {}
