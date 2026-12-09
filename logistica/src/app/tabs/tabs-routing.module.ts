import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';
import { adminGuard } from '../guard/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    // Valida la sesión también al navegar entre las páginas hijas.
    canActivateChild: [adminGuard],
    children: [
      {
        path: 'perfil',
        loadChildren: () => import('../perfil/perfil.module').then(m => m.PerfilPageModule)
      },
      {
        path: 'resumen',
        loadChildren: () => import('../resumen/resumen.module').then(m => m.ResumenPageModule)
      },
      // Direcciones antiguas de la plantilla.
      { path: 'tab1', redirectTo: 'envios-list', pathMatch: 'full' },
      { path: 'tab2', redirectTo: 'flotas-list', pathMatch: 'full' },
      { path: 'tab3', redirectTo: 'resumen', pathMatch: 'full' },
      {
        path: 'clientes-list',
        loadChildren: () => import('../clientes-list/clientes-list.module').then(m => m.ClientesListPageModule)
      },
      {
        path: 'choferes-list',
        loadChildren: () => import('../choferes-list/choferes-list.module').then(m => m.ChoferesListPageModule)
      },
      {
        path: 'direccioncliente-list',
        loadChildren: () => import('../direccioncliente-list/direccioncliente-list.module').then(m => m.DireccionclienteListPageModule)
      },
      {
        path: 'estados-list',
        loadChildren: () => import('../estados-list/estados-list.module').then(m => m.EstadosListPageModule)
      },
      {
        path: 'municipios-list',
        loadChildren: () => import('../municipios-list/municipios-list.module').then(m => m.MunicipiosListPageModule)
      },
      {
        path: 'telefonocliente-list',
        loadChildren: () => import('../telefonocliente-list/telefonocliente-list.module').then(m => m.TelefonoclienteListPageModule)
      },
      {
        path: 'flotas-list',
        loadChildren: () => import('../flotas-list/flotas-list.module').then(m => m.FlotasListPageModule)
      },
      {
        path: 'envios-list',
        loadChildren: () => import('../envios-list/envios-list.module').then(m => m.EnviosListPageModule)
      },
      {
        path: 'historialrastreo-list',
        loadChildren: () => import('../historialrastreo-list/historialrastreo-list.module').then(m => m.HistorialrastreoListPageModule)
      },
      {
        path: 'incidencias-list',
        loadChildren: () => import('../incidencias-list/incidencias-list.module').then(m => m.IncidenciasListPageModule)
      },
      {
        path: 'pagos-list',
        loadChildren: () => import('../pagos-list/pagos-list.module').then(m => m.PagosListPageModule)
      },
      {
        path: 'paquetesdetalle-list',
        loadChildren: () => import('../paquetesdetalle-list/paquetesdetalle-list.module').then(m => m.PaquetesdetalleListPageModule)
      },
      {
        path: 'sucursales-list',
        loadChildren: () => import('../sucursales-list/sucursales-list.module').then(m => m.SucursalesListPageModule)
      },
      {
        path: 'tbinventarioalmacen-list',
        loadChildren: () => import('../tbinventarioalmacen-list/tbinventarioalmacen-list.module').then(m => m.TbinventarioalmacenListPageModule)
      },
      {
        path: 'tbmantenimiento-list',
        loadChildren: () => import('../tbmantenimiento-list/tbmantenimiento-list.module').then(m => m.TbmantenimientoListPageModule)
      },
      {
        path: 'clientes-view/:id',
        loadChildren: () => import('../clientes-view/clientes-view.module').then(m => m.ClientesViewPageModule)
      },
      {
        path: 'choferes-view/:id',
        loadChildren: () => import('../choferes-view/choferes-view.module').then(m => m.ChoferesViewPageModule)
      },
      {
        path: 'direccioncliente-view/:id',
        loadChildren: () => import('../direccioncliente-view/direccioncliente-view.module').then(m => m.DireccionclienteViewPageModule)
      },
      {
        path: 'estados-view/:id',
        loadChildren: () => import('../estados-view/estados-view.module').then(m => m.EstadosViewPageModule)
      },
      {
        path: 'municipios-view/:id',
        loadChildren: () => import('../municipios-view/municipios-view.module').then(m => m.MunicipiosViewPageModule)
      },
      {
        path: 'telefonocliente-view/:id',
        loadChildren: () => import('../telefonocliente-view/telefonocliente-view.module').then(m => m.TelefonoclienteViewPageModule)
      },
      {
        path: 'flotas-view/:id',
        loadChildren: () => import('../flotas-view/flotas-view.module').then(m => m.FlotasViewPageModule)
      },
      {
        path: 'historialrastreo-view/:id',
        loadChildren: () => import('../historialrastreo-view/historialrastreo-view.module').then(m => m.HistorialrastreoViewPageModule)
      },
      {
        path: 'incidencias-view/:id',
        loadChildren: () => import('../incidencias-view/incidencias-view.module').then(m => m.IncidenciasViewPageModule)
      },
      {
        path: 'pagos-view/:id',
        loadChildren: () => import('../pagos-view/pagos-view.module').then(m => m.PagosViewPageModule)
      },
      {
        path: 'paquetesdetalle-view/:id',
        loadChildren: () => import('../paquetesdetalle-view/paquetesdetalle-view.module').then(m => m.PaquetesdetalleViewPageModule)
      },
      {
        path: 'sucursales-view/:id',
        loadChildren: () => import('../sucursales-view/sucursales-view.module').then(m => m.SucursalesViewPageModule)
      },
      {
        path: 'tbinventarioalmacen-view/:id',
        loadChildren: () => import('../tbinventarioalmacen-view/tbinventarioalmacen-view.module').then(m => m.TbinventarioalmacenViewPageModule)
      },
      {
        path: 'tbmantenimiento-view/:id',
        loadChildren: () => import('../tbmantenimiento-view/tbmantenimiento-view.module').then(m => m.TbmantenimientoViewPageModule)
      },
      {
        path: 'envio-detalle/:id',
        loadChildren: () => import('../envio-detalle/envio-detalle.module').then(m => m.EnvioDetallePageModule)
      },
      {
        path: 'envio-form',
        loadChildren: () => import('../envio-form/envio-form.module').then(m => m.EnvioFormPageModule)
      },
      {
        path: 'envio-edit/:id',
        loadChildren: () => import('../envio-edit/envio-edit.module').then(m => m.EnvioEditPageModule)
      },
      {
        path: '',
        redirectTo: 'envios-list',
        pathMatch: 'full'
      }

    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
