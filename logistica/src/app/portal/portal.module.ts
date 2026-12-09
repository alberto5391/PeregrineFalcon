import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { PortalPage } from './portal.page';
import { MisEnviosPage } from './mis-envios/mis-envios.page';
import { EnvioClientePage } from './envio-cliente/envio-cliente.page';
import { RastrearPage } from './rastrear/rastrear.page';
import { RastreoResultadoComponent } from './rastreo-resultado/rastreo-resultado.component';
import { CompletarRegistroComponent } from './completar-registro/completar-registro.component';
import { TelefonoFormComponent } from './telefono-form/telefono-form.component';
import { DireccionFormComponent } from './direccion-form/direccion-form.component';

// /portal/envios          -> pestaña "Mis envíos"
// /portal/envios/:guia    -> detalle de uno de mis envíos (misma pestaña)
// /portal/rastrear        -> pestaña "Rastrear"
const routes: Routes = [
  {
    path: '',
    component: PortalPage,
    children: [
      { path: 'envios', component: MisEnviosPage },
      { path: 'envios/:guia', component: EnvioClientePage },
      { path: 'rastrear', component: RastrearPage },
      { path: '', redirectTo: 'envios', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  declarations: [PortalPage, MisEnviosPage, EnvioClientePage, RastrearPage, RastreoResultadoComponent, CompletarRegistroComponent, TelefonoFormComponent, DireccionFormComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule, RouterModule.forChild(routes)]
})
export class PortalPageModule {}
