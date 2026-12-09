# Script para generar automáticamente todos los componentes view
# Mapeo de tablas con sus campos ID principales

$tables = @{
    'clientes' = 'idcliente'
    'choferes' = 'idchofer'
    'estados' = 'idestado'
    'municipios' = 'idmunicipio'
    'telefonocliente' = 'idtelefonocliente'
    'flotas' = 'idflotas'
    'direccioncliente' = 'iddireccion'
    'incidencias' = 'idincidencia'
    'pagos' = 'idpago'
    'paquetesdetalle' = 'idpaquete'
    'sucursales' = 'idsucursal'
    'tbinventarioalmacen' = 'idinventario'
    'tbmantenimiento' = 'idmantenimiento'
    'historialrastreo' = 'idhistorial'
}

# Función para actualizar un archivo TypeScript con la lógica de view
function Update-ViewTypeScript {
    param(
        [string]$filePath,
        [string]$tableName,
        [string]$componentName,
        [string]$idField
    )
    
    $content = @"
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import axios from 'axios';
import { environment } from '../../environments/environment';

interface TableItem {
  [$idField]?: number;
  [key: string]: any;
}

@Component({
  selector: 'app-${componentName}-view',
  templateUrl: './${componentName}-view.page.html',
  styleUrls: ['./${componentName}-view.page.scss'],
  standalone: false,
})
export class ${componentName | ucfirst}ViewPage implements OnInit {

  item: TableItem | null = null;
  mensajeError: string = '';

  constructor(
    private route: ActivatedRoute,
    private loading: LoadingController
  ) {}

  ngOnInit(): void {
    this.cargarItem();
  }

  async cargarItem(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id');

    this.item = null;
    this.mensajeError = '';

    if (!id) {
      this.mensajeError = 'No se recibió el ID del registro.';
      return;
    }

    const loading = await this.loading.create({
      message: 'Cargando...',
      spinner: 'bubbles',
    });

    await loading.present();

    try {
      const response = await axios.get<{ data: TableItem }>(
        `\${environment.apiUrl}/items/${tableName}/\${encodeURIComponent(id)}`
      );

      this.item = response.data.data;
    } catch (error) {
      console.error('Error al cargar:', error);
      this.mensajeError = 'No se pudo cargar el registro. Revisa el ID, la conexión y los permisos de lectura.';
    } finally {
      await loading.dismiss();
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== '${idField}');
  }

  abrirPagina(): void {
    if (!this.item) {
      return;
    }

    const url = `\${environment.apiUrl}/items/${tableName}/\${this.item['${idField}']}`;;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
"@
    
    Set-Content -Path $filePath -Value $content
}

# Función para actualizar un archivo HTML con la plantilla de view
function Update-ViewHTML {
    param(
        [string]$filePath,
        [string]$tableName,
        [string]$idField
    )
    
    $content = @"
<ion-header>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-back-button [defaultHref]="'/${tableName}-list'"></ion-back-button>
    </ion-buttons>
    <ion-title>Detalle del Registro</ion-title>
  </ion-toolbar>
</ion-header>

<ion-content>
  <ion-text color="danger" *ngIf="mensajeError">
    <p class="ion-padding">{{ mensajeError }}</p>
  </ion-text>

  <ion-card *ngIf="item as detalle">
    <ion-card-header>
      <ion-card-title>#{{ detalle['${idField}'] }}</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <ion-list>
        <ion-item *ngFor="let key of getKeys(detalle)">
          <ion-label class="ion-text-wrap">
            <p>{{ key }}</p>
            <h2>{{ detalle[key] }}</h2>
          </ion-label>
        </ion-item>
      </ion-list>
    </ion-card-content>
  </ion-card>
</ion-content>

<ion-footer *ngIf="item">
  <ion-toolbar>
    <ion-button fill="solid" expand="block" (click)="abrirPagina()">
      Ver respuesta de la API
    </ion-button>
  </ion-toolbar>
</ion-footer>
"@
    
    Set-Content -Path $filePath -Value $content
}

Write-Host "Configurando componentes view..."

foreach ($table in $tables.GetEnumerator()) {
    $tableName = $table.Key
    $idField = $table.Value
    $componentName = $tableName -replace '([a-z])([A-Z])', '$1-$2' | % { $_.ToLower() }
    
    $viewDir = "C:\aplicaciones moviles\docker\logistica\src\app\${tableName}-view"
    $tsFile = "$viewDir\${tableName}-view.page.ts"
    $htmlFile = "$viewDir\${tableName}-view.page.html"
    
    if (Test-Path $viewDir) {
        Write-Host "Actualizando $tableName..."
        Update-ViewTypeScript -filePath $tsFile -tableName $tableName -componentName $tableName -idField $idField
        Update-ViewHTML -filePath $htmlFile -tableName $tableName -idField $idField
    } else {
        Write-Host "⚠️  Directorio no encontrado: $viewDir"
    }
}

Write-Host "✅ Configuración completada"
