import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.logistica.app',
  appName: 'Peregrine Falcon',
  webDir: 'www',
  // La API local va por http (sin certificado): se sirve la app con esquema http
  // y se permite tráfico en claro para que el WebView no bloquee las peticiones.
  server: {
    androidScheme: 'http',
    cleartext: true
  }
};

export default config;
