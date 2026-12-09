import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

// Exige una sesión válida (cualquier rol).
export const authGuard: CanActivateFn = async (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return await auth.validarSesion()
    ? true
    : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

// Administración (tabs, catálogos, imágenes): solo administradores.
// Un cliente que intente entrar se envía a su portal.
export const adminGuard: CanActivateFn = async (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!await auth.validarSesion()) {
    return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
  }
  try {
    return await auth.esAdmin() ? true : router.createUrlTree(['/portal']);
  } catch {
    return router.createUrlTree(['/login']);
  }
};

// Portal de clientes: un administrador que entre aquí va a su panel.
export const clienteGuard: CanActivateFn = async (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!await auth.validarSesion()) {
    return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
  }
  try {
    return await auth.esAdmin() ? router.createUrlTree(['/tabs/envios-list']) : true;
  } catch {
    return router.createUrlTree(['/login']);
  }
};
