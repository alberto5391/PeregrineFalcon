import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EnviosListPage } from './envios-list.page';

const routes: Routes = [
  {
    path: '',
    component: EnviosListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EnviosListPageRoutingModule {}
