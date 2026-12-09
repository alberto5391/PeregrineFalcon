import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TelefonoclienteListPage } from './telefonocliente-list.page';

const routes: Routes = [
  {
    path: '',
    component: TelefonoclienteListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TelefonoclienteListPageRoutingModule {}
