import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { PerfilPage } from './perfil.page';

@NgModule({
  declarations: [PerfilPage],
  imports: [CommonModule, IonicModule, ToolbarModule, RouterModule.forChild([{ path: '', component: PerfilPage }])]
})
export class PerfilPageModule {}
