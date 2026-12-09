import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TelefonoclienteFormPage } from './telefonocliente-form.page';

const routes: Routes = [
  {
    path: '',
    component: TelefonoclienteFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TelefonoclienteFormPageRoutingModule {}
