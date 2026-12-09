import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { adminGuard, clienteGuard } from './guard/auth.guard';

const routes: Routes = [
  {
    // Protege todas las páginas hijas: listas, detalles e Inicio.
    path: 'tabs',
    canActivate: [adminGuard],
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: '',
    redirectTo: '/tabs/envios-list',
    pathMatch: 'full'
  },
  {
    // Portal de clientes: rastrear sus propios envíos.
    path: 'portal',
    canActivate: [clienteGuard],
    loadChildren: () => import('./portal/portal.module').then(m => m.PortalPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'ejemplos-campos',
    canActivate: [adminGuard],
    loadChildren: () => import('./ejemplos-campos/ejemplos-campos.module')
      .then(m => m.EjemplosCamposPageModule)
  },
  {
    path: 'chofer-imagen/:id',
    canActivate: [adminGuard],
    loadChildren: () => import('./chofer-imagen/chofer-imagen.module').then(m => m.ChoferImagenPageModule)
  },
  {
    path: 'incidencia-imagen/:id',
    canActivate: [adminGuard],
    loadChildren: () => import('./incidencia-imagen/incidencia-imagen.module').then(m => m.IncidenciaImagenPageModule)
  },
  {
    path: 'envio-imagen/:id',
    canActivate: [adminGuard],
    loadChildren: () => import('./envio-imagen/envio-imagen.module').then(m => m.EnvioImagenPageModule)
  },
  {
    path: 'pago-imagen/:id',
    canActivate: [adminGuard],
    loadChildren: () => import('./pago-imagen/pago-imagen.module').then(m => m.PagoImagenPageModule)
  },
  {
    path: 'mantenimiento-imagen/:id',
    canActivate: [adminGuard],
    loadChildren: () => import('./mantenimiento-imagen/mantenimiento-imagen.module').then(m => m.MantenimientoImagenPageModule)
  },
  {
    path: 'flota-imagen/:id',
    canActivate: [adminGuard],
    loadChildren: () => import('./flota-imagen/flota-imagen.module').then(m => m.FlotaImagenPageModule)
  },
  {
    path: 'registro',
    loadChildren: () => import('./registro/registro.module').then(m => m.RegistroPageModule)
  },
  // Direcciones antiguas sin /tabs y cualquier ruta desconocida.
  { path: 'envios-list', redirectTo: 'tabs/envios-list', pathMatch: 'full' },
  { path: 'flotas-list', redirectTo: 'tabs/flotas-list', pathMatch: 'full' },
  { path: 'resumen', redirectTo: 'tabs/resumen', pathMatch: 'full' },
  { path: '**', redirectTo: 'tabs/envios-list' }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
