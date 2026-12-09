import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TelefonoclienteViewPage } from './telefonocliente-view.page';

const routes: Routes = [
  {
    path: '',
    component: TelefonoclienteViewPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TelefonoclienteViewPageRoutingModule {}
