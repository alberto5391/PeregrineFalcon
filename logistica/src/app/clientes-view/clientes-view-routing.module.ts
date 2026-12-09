import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ClientesViewPage } from './clientes-view.page';

const routes: Routes = [
  {
    path: '',
    component: ClientesViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClientesViewPageRoutingModule {}
