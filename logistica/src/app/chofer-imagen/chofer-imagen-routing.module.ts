import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ChoferImagenPage } from './chofer-imagen.page';

const routes: Routes = [
  {
    path: '',
    component: ChoferImagenPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChoferImagenPageRoutingModule {}
