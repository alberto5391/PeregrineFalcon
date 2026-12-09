import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { ToolbarModule } from '../components/toolbar/toolbar.module';
import { ResumenPage } from './resumen.page';

@NgModule({
  declarations: [ResumenPage],
  imports: [CommonModule, IonicModule, ToolbarModule, RouterModule.forChild([{ path: '', component: ResumenPage }])]
})
export class ResumenPageModule {}
