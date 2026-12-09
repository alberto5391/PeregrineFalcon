import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { TbmantenimientoService, TbmantenimientoGuardar } from '../services/tbmantenimiento';
import { ImagenesService } from '../services/imagenes';
import { CatalogosService, Opcion } from '../services/catalogos';
import { TIPOS_SERVICIO } from '../services/opciones-operacion';

@Component({
  selector: 'app-tbmantenimiento-form',
  templateUrl: './tbmantenimiento-form.page.html',
  styleUrls: ['./tbmantenimiento-form.page.scss'],
  standalone: false,
})
export class TbmantenimientoFormPage implements OnInit, OnDestroy {
  tiposServicio = TIPOS_SERVICIO;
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
    fkvehiculo: {
      required: 'Selecciona un vehículo.'
    },
    tipo_servicio: {
      required: 'Selecciona el tipo de servicio.',
      maxlength: 'El tipo de servicio no debe superar 100 caracteres.'
    },
    descripcion: {
      required: 'La descripción es obligatoria.'
    },
    tallernombre: {
      maxlength: 'El taller no debe superar 100 caracteres.'
    },
    costo: {
      required: 'El costo es obligatorio.',
      min: 'El costo debe ser igual o mayor que 0.'
    },
    fechaingreso: {
      required: 'La fecha de ingreso es obligatoria.'
    },
    kmalservicio: {
      required: 'El kilometraje al servicio es obligatorio.',
      min: 'El kilometraje al servicio debe ser igual o mayor que 0.',
      pattern: 'El kilometraje al servicio debe contener únicamente números enteros.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private tbmantenimientoService: TbmantenimientoService,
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
      fkvehiculo: [null, [
        Validators.required
      ]],
      tipo_servicio: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      descripcion: ['', [
        Validators.required
      ]],
      tallernombre: ['', [
        Validators.maxLength(100)
      ]],
      costo: ['', [
        Validators.required,
        Validators.min(0)
      ]],
      fechaingreso: ['', [
        Validators.required
      ]],
      fechasalida: [''],
      kmalservicio: ['', [
        Validators.required,
        Validators.min(0),
        Validators.pattern('^[0-9]+$')
      ]]
    });
  }

  // Carga las opciones de las llaves foráneas para mostrarlas en los ion-select.
  private async cargarOpciones(): Promise<void> {
    await Promise.all([
      this.cargarCatalogo('fkvehiculo', 'flotas', 'idvehiculo', ['placa', 'marca'])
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
      const registro = await firstValueFrom(this.tbmantenimientoService.detalle(this.id));

      this.imagenId = registro.imagen ?? null;
      if (this.imagenId) {
        try { this.mostrarImagen(await this.imagenesService.obtener(this.imagenId)); }
        catch { this.mensajeImagen = 'No fue posible cargar la imagen actual.'; }
      }

      this.registroForm.patchValue({
        fkvehiculo: registro.fkvehiculo ?? null,
        tipo_servicio: registro.tipo_servicio ?? '',
        descripcion: registro.descripcion ?? '',
        tallernombre: registro.tallernombre ?? '',
        costo: registro.costo ?? '',
        fechaingreso: registro.fechaingreso ? String(registro.fechaingreso).slice(0, 10) : '',
        fechasalida: registro.fechasalida ? String(registro.fechasalida).slice(0, 10) : '',
        kmalservicio: registro.kmalservicio ?? ''
      });
    } catch (error) {
      console.error('Error al cargar el mantenimiento:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del mantenimiento. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: TbmantenimientoGuardar = {
      fkvehiculo: Number(valores.fkvehiculo),
      tipo_servicio: valores.tipo_servicio.trim(),
      descripcion: valores.descripcion.trim(),
      tallernombre: valores.tallernombre?.trim() || null,
      costo: Number(valores.costo),
      fechaingreso: valores.fechaingreso,
      fechasalida: valores.fechasalida || null,
      kmalservicio: Number(valores.kmalservicio)
    };

    try {
      if (this.archivoImagen) {
        this.imagenId = await this.imagenesService.subir(this.archivoImagen);
        this.archivoImagen = null;
      }
      if (this.imagenId) registro.imagen = this.imagenId;

      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.tbmantenimientoService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.tbmantenimientoService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Mantenimiento actualizado' : 'Mantenimiento guardado',
        message: this.esEdicion
          ? 'El mantenimiento fue actualizado correctamente.'
          : 'El mantenimiento fue registrado correctamente.',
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
          ? 'Error al actualizar el mantenimiento:'
          : 'Error al guardar el mantenimiento:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar el mantenimiento. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el mantenimiento. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
