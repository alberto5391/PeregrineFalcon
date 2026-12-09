import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { IncidenciasService, IncidenciasGuardar } from '../services/incidencias';
import { ImagenesService } from '../services/imagenes';
import { CatalogosService, Opcion } from '../services/catalogos';
import { TIPOS_INCIDENCIA, NIVELES_GRAVEDAD, ESTADOS_INCIDENCIA } from '../services/opciones-incidencia';

@Component({
  selector: 'app-incidencias-form',
  templateUrl: './incidencias-form.page.html',
  styleUrls: ['./incidencias-form.page.scss'],
  standalone: false,
})
export class IncidenciasFormPage implements OnInit, OnDestroy {
  tipos = TIPOS_INCIDENCIA;
  gravedades = NIVELES_GRAVEDAD;
  estadosIncidencia = ESTADOS_INCIDENCIA;
  archivoImagen: File | null = null;
  imagenId: string | null = null;
  imagenUrl = '';
  mensajeImagen = '';

  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;
  opciones: Record<string, Opcion[]> = {};

  mensajesValidacion: Record<string, Record<string, string>> = {
    tipo_incidencia: {
      required: 'Selecciona el tipo de incidencia.',
      maxlength: 'El tipo de incidencia no debe superar 100 caracteres.'
    },
    nivel_gravedad: {
      required: 'Selecciona el nivel de gravedad.',
      maxlength: 'El nivel de gravedad no debe superar 50 caracteres.'
    },
    estado_incidencia: {
      required: 'Selecciona el estado de la incidencia.',
      maxlength: 'El estado de la incidencia no debe superar 50 caracteres.'
    },
    descripcion: {
      required: 'La descripción es obligatoria.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private incidenciasService: IncidenciasService,
    private catalogosService: CatalogosService,
    private imagenesService: ImagenesService
  ) {}

  get esEdicion(): boolean {
    return this.id !== undefined;
  }

  async ngOnInit(): Promise<void> {
    this.crearFormulario();

    await Promise.all([
      this.cargarOpciones(),
      this.esEdicion ? this.cargarRegistro() : Promise.resolve()
    ]);
  }

  private crearFormulario(): void {
    this.registroForm = this.formBuilder.group({
      fkenvio: [null],
      fkvehiculo: [null],
      fkchofer: [null],
      tipo_incidencia: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      nivel_gravedad: ['', [
        Validators.required,
        Validators.maxLength(50)
      ]],
      estado_incidencia: ['Abierta', [
        Validators.required,
        Validators.maxLength(50)
      ]],
      descripcion: ['', [
        Validators.required
      ]]
    });
  }

  // Carga las opciones de las llaves foráneas para mostrarlas en los ion-select.
  private async cargarOpciones(): Promise<void> {
    await Promise.all([
      this.cargarCatalogo('fkenvio', 'envios', 'idenvio', ['numeroguia']),
      this.cargarCatalogo('fkvehiculo', 'flotas', 'idvehiculo', ['placa', 'marca']),
      this.cargarCatalogo('fkchofer', 'choferes', 'idchofer', ['nombrechofer', 'apellidopat'])
    ]);
  }

  private async cargarCatalogo(
    control: string,
    coleccion: string,
    campoId: string,
    camposEtiqueta: string[]
  ): Promise<void> {
    try {
      this.opciones[control] = await firstValueFrom(
        this.catalogosService.opciones(coleccion, campoId, camposEtiqueta)
      );
    } catch (error) {
      console.error(`Error al cargar ${coleccion}:`, error);
      this.opciones[control] = [];
    }
  }

  onImagenSeleccionada(event: Event): void {
    this.archivoImagen = (event.target as HTMLInputElement).files?.[0] ?? null;
    if (this.archivoImagen) {
      this.mensajeImagen = '';
      this.mostrarImagen(this.archivoImagen);
    }
  }

  private mostrarImagen(archivo: Blob): void {
    if (this.imagenUrl) URL.revokeObjectURL(this.imagenUrl);
    this.imagenUrl = URL.createObjectURL(archivo);
  }

  ngOnDestroy(): void {
    if (this.imagenUrl) URL.revokeObjectURL(this.imagenUrl);
  }

  getError(controlName: string): string {
    const control = this.registroForm.get(controlName);

    if (!control || !control.errors || !(control.touched || control.dirty)) {
      return '';
    }

    const tipoError = Object.keys(control.errors)[0];

    return this.mensajesValidacion[controlName]?.[tipoError]
      ?? 'El valor ingresado no es válido.';
  }

  private async cargarRegistro(): Promise<void> {
    if (this.id === undefined) {
      return;
    }

    this.cargando = true;

    try {
      const registro = await firstValueFrom(this.incidenciasService.detalle(this.id));

      this.imagenId = registro.imagen ?? null;
      if (this.imagenId) {
        try { this.mostrarImagen(await this.imagenesService.obtener(this.imagenId)); }
        catch { this.mensajeImagen = 'No fue posible cargar la imagen actual.'; }
      }

      this.registroForm.patchValue({
        fkenvio: registro.fkenvio ?? null,
        fkvehiculo: registro.fkvehiculo ?? null,
        fkchofer: registro.fkchofer ?? null,
        tipo_incidencia: registro.tipo_incidencia ?? '',
        nivel_gravedad: registro.nivel_gravedad ?? '',
        estado_incidencia: registro.estado_incidencia ?? '',
        descripcion: registro.descripcion ?? ''
      });
    } catch (error) {
      console.error('Error al cargar la incidencia:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos de la incidencia. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.cargando = false;
    }
  }

  async cerrarModal(): Promise<void> {
    await this.modalController.dismiss({
      guardado: false
    });
  }

  async guardar(): Promise<void> {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    this.guardando = true;

    const valores = this.registroForm.value;

    const registro: IncidenciasGuardar = {
      fkenvio: valores.fkenvio === '' || valores.fkenvio === null ? null : Number(valores.fkenvio),
      fkvehiculo: valores.fkvehiculo === '' || valores.fkvehiculo === null ? null : Number(valores.fkvehiculo),
      fkchofer: valores.fkchofer === '' || valores.fkchofer === null ? null : Number(valores.fkchofer),
      tipo_incidencia: valores.tipo_incidencia.trim(),
      nivel_gravedad: valores.nivel_gravedad.trim(),
      estado_incidencia: valores.estado_incidencia.trim(),
      descripcion: valores.descripcion.trim()
    };

    try {
      if (this.archivoImagen) {
        this.imagenId = await this.imagenesService.subir(this.archivoImagen);
        this.archivoImagen = null;
      }
      if (this.imagenId) registro.imagen = this.imagenId;

      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.incidenciasService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.incidenciasService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Incidencia actualizada' : 'Incidencia guardada',
        message: this.esEdicion
          ? 'La incidencia fue actualizada correctamente.'
          : 'La incidencia fue registrada correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.modalController.dismiss({
        guardado: true
      });
    } catch (error) {
      console.error(
        this.esEdicion
          ? 'Error al actualizar la incidencia:'
          : 'Error al guardar la incidencia:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar la incidencia. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar la incidencia. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
