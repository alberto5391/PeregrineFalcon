import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { FlotasService, FlotasGuardar } from '../services/flotas';
import { ImagenesService } from '../services/imagenes';
import { ESTADOS_FLOTA, TIPOS_VEHICULO } from '../services/estados-flota';

@Component({
  selector: 'app-flotas-form',
  templateUrl: './flotas-form.page.html',
  styleUrls: ['./flotas-form.page.scss'],
  standalone: false,
})
export class FlotasFormPage implements OnInit, OnDestroy {
  estados = ESTADOS_FLOTA;
  tipos = TIPOS_VEHICULO;
  archivoImagen: File | null = null;
  imagenId: string | null = null;
  imagenUrl = '';
  mensajeImagen = '';

  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;

  mensajesValidacion: Record<string, Record<string, string>> = {
    VIN: {
      required: 'El vIN es obligatorio.',
      minlength: 'El vIN debe tener exactamente 17 caracteres.',
      maxlength: 'El vIN debe tener exactamente 17 caracteres.'
    },
    placa: {
      required: 'La placa es obligatoria.',
      maxlength: 'La placa no debe superar 7 caracteres.'
    },
    marca: {
      required: 'La marca es obligatoria.',
      maxlength: 'La marca no debe superar 50 caracteres.'
    },
    modelo: {
      required: 'El modelo (año) es obligatorio.',
      min: 'El modelo (año) debe ser igual o mayor que 1901.',
      max: 'El modelo (año) debe ser igual o menor que 2155.',
      pattern: 'El modelo (año) debe contener únicamente números enteros.'
    },
    kmactual: {
      required: 'El kilometraje actual es obligatorio.',
      min: 'El kilometraje actual debe ser igual o mayor que 0.',
      pattern: 'El kilometraje actual debe contener únicamente números enteros.'
    },
    tipo_vehiculo: {
      required: 'Selecciona el tipo de vehículo.',
      maxlength: 'El tipo de vehículo no debe superar 100 caracteres.'
    },
    capacidadkg: {
      required: 'La capacidad (kg) es obligatoria.',
      min: 'La capacidad (kg) debe ser igual o mayor que 1.',
      pattern: 'La capacidad (kg) debe contener únicamente números enteros.'
    },
    estado_flota: {
      required: 'El estado de la unidad es obligatorio.',
      maxlength: 'El estado de la unidad no debe superar 100 caracteres.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private flotasService: FlotasService,
    private imagenesService: ImagenesService
  ) {}

  get esEdicion(): boolean {
    return this.id !== undefined;
  }

  async ngOnInit(): Promise<void> {
    this.crearFormulario();

    if (this.esEdicion) {
      await this.cargarRegistro();
    }
  }

  private crearFormulario(): void {
    this.registroForm = this.formBuilder.group({
      VIN: ['', [
        Validators.required,
        Validators.minLength(17),
        Validators.maxLength(17)
      ]],
      placa: ['', [
        Validators.required,
        Validators.maxLength(7)
      ]],
      marca: ['', [
        Validators.required,
        Validators.maxLength(50)
      ]],
      modelo: ['', [
        Validators.required,
        Validators.min(1901),
        Validators.max(2155),
        Validators.pattern('^[0-9]+$')
      ]],
      kmactual: [0, [
        Validators.required,
        Validators.min(0),
        Validators.pattern('^[0-9]+$')
      ]],
      tipo_vehiculo: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      capacidadkg: ['', [
        Validators.required,
        Validators.min(1),
        Validators.pattern('^[0-9]+$')
      ]],
      estado_flota: ['Disponible', [
        Validators.required,
        Validators.maxLength(100)
      ]]
    });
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

  // Capacidad típica del tipo elegido, para orientar al capturar la capacidad.
  get capacidadTipica(): number | null {
    const tipo = this.registroForm?.get('tipo_vehiculo')?.value;
    return TIPOS_VEHICULO.find(t => t.tipo === tipo)?.capacidad ?? null;
  }

  // Al elegir el tipo, propone su capacidad típica si aún no hay una capturada.
  tipoElegido(): void {
    const capacidad = this.registroForm.get('capacidadkg');
    if (capacidad && !capacidad.value && this.capacidadTipica) {
      capacidad.setValue(this.capacidadTipica);
    }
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
      const registro = await firstValueFrom(this.flotasService.detalle(this.id));

      this.imagenId = registro.imagen ?? null;
      if (this.imagenId) {
        try { this.mostrarImagen(await this.imagenesService.obtener(this.imagenId)); }
        catch { this.mensajeImagen = 'No fue posible cargar la imagen actual.'; }
      }

      this.registroForm.patchValue({
        VIN: registro.VIN ?? '',
        placa: registro.placa ?? '',
        marca: registro.marca ?? '',
        modelo: registro.modelo ?? '',
        kmactual: registro.kmactual ?? '',
        tipo_vehiculo: registro.tipo_vehiculo ?? '',
        capacidadkg: registro.capacidadkg ?? '',
        estado_flota: registro.estado_flota ?? ''
      });
    } catch (error) {
      console.error('Error al cargar el vehículo:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del vehículo. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: FlotasGuardar = {
      VIN: valores.VIN.trim().toUpperCase(),
      placa: valores.placa.trim().toUpperCase(),
      marca: valores.marca.trim(),
      modelo: Number(valores.modelo),
      kmactual: Number(valores.kmactual),
      tipo_vehiculo: valores.tipo_vehiculo.trim(),
      capacidadkg: Number(valores.capacidadkg),
      estado_flota: valores.estado_flota.trim()
    };

    try {
      if (this.archivoImagen) {
        this.imagenId = await this.imagenesService.subir(this.archivoImagen);
        this.archivoImagen = null;
      }
      if (this.imagenId) registro.imagen = this.imagenId;

      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.flotasService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.flotasService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Vehículo actualizado' : 'Vehículo guardado',
        message: this.esEdicion
          ? 'El vehículo fue actualizado correctamente.'
          : 'El vehículo fue registrado correctamente.',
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
          ? 'Error al actualizar el vehículo:'
          : 'Error al guardar el vehículo:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar el vehículo. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el vehículo. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
