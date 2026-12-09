import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MunicipiosViewPageRoutingModule } from './municipios-view-routing.module';

import { MunicipiosViewPage } from './municipios-view.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MunicipiosViewPageRoutingModule
  ],
  declarations: [MunicipiosViewPage]
})
export class MunicipiosViewPageModule {}
