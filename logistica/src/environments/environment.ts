// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000',
  // Flows de Directus del portal de clientes (webhook GET). Ver services/portal.ts.
  flujos: {
    misEnvios: '9b76d845-6a8d-44c6-a9f5-0a0efcfd0818',
    rastrear: 'b589a93d-d612-4468-9c24-138499b0b288',
    // Acciones del cliente sobre su cuenta (registro, datos, foto, teléfonos, direcciones).
    miCuenta: '0a1c6976-8693-465b-a34d-a8d602656d4c'
  }
};
