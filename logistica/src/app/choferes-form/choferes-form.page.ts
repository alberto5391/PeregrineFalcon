import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { ChoferesService, ChoferesGuardar } from '../services/choferes';
import { ImagenesService } from '../services/imagenes';
import { FlotasDetalle, FlotasService } from '../services/flotas';

@Component({
  selector: 'app-choferes-form',
  templateUrl: './choferes-form.page.html',
  styleUrls: ['./choferes-form.page.scss'],
  standalone: false,
})
export class ChoferesFormPage implements OnInit, OnDestroy {
  archivoImagen: File | null = null;
  imagenId: string | null = null;
  imagenUrl = '';
  mensajeImagen = '';

  // Llega desde el listado mediante componentProps; sin ID el formulario crea.
  @Input() id?: number;

  // Manual 14: catálogo de vehículos y enlaces que tenía el chofer al abrir la edición.
  vehiculos: FlotasDetalle[] = [];
  enlacesVehiculos: { id: number; vehiculoId: number }[] = [];
  mensajeVehiculos = '';

  registroForm!: FormGroup;
  cargando: boolean = false;
  guardando: boolean = false;

  mensajesValidacion: Record<string, Record<string, string>> = {
    nombrechofer: {
      required: 'El nombre es obligatorio.',
      maxlength: 'El nombre no debe superar 100 caracteres.'
    },
    apellidopat: {
      required: 'El apellido paterno es obligatorio.',
      maxlength: 'El apellido paterno no debe superar 100 caracteres.'
    },
    apellidomat: {
      required: 'El apellido materno es obligatorio.',
      maxlength: 'El apellido materno no debe superar 100 caracteres.'
    },
    numlicencia: {
      required: 'El número de licencia es obligatorio.',
      maxlength: 'El número de licencia no debe superar 20 caracteres.'
    },
    vigencialicencia: {
      required: 'La vigencia de la licencia es obligatoria.'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private modalController: ModalController,
    private choferesService: ChoferesService,
    private flotasService: FlotasService,
    private imagenesService: ImagenesService
  ) {}

  get esEdicion(): boolean {
    return this.id !== undefined;
  }

  async ngOnInit(): Promise<void> {
    this.crearFormulario();
    await this.cargarVehiculos();

    if (this.esEdicion) {
      await this.cargarRegistro();
    }
  }

  private crearFormulario(): void {
    this.registroForm = this.formBuilder.group({
      nombrechofer: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      apellidopat: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      apellidomat: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      numlicencia: ['', [
        Validators.required,
        Validators.maxLength(20)
      ]],
      vigencialicencia: ['', [
        Validators.required
      ]],
      activo: [true]
    });
    this.registroForm.addControl('vehiculos', this.formBuilder.array([]));
  }

  get vehiculosFA(): FormArray {
    return this.registroForm.get('vehiculos') as FormArray;
  }

  agregarVehiculo(): void {
    this.vehiculosFA.push(new FormControl(null, Validators.required));
  }

  eliminarVehiculo(indice: number): void {
    this.vehiculosFA.removeAt(indice);
  }

  private async cargarVehiculos(): Promise<void> {
    try {
      this.vehiculos = await firstValueFrom(this.flotasService.listado(1, 100));
    } catch {
      this.mensajeVehiculos = 'No fue posible cargar el catálogo de vehículos.';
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
      const registro = await firstValueFrom(this.choferesService.detalle(this.id));

      this.enlacesVehiculos = (registro.vehiculos ?? []).map(enlace => ({ id: enlace.id, vehiculoId: enlace.flotas_id.idvehiculo }));
      this.vehiculosFA.clear();
      for (const enlace of this.enlacesVehiculos) {
        this.vehiculosFA.push(new FormControl(enlace.vehiculoId, Validators.required));
      }

      this.imagenId = registro.imagen ?? null;
      if (this.imagenId) {
        try { this.mostrarImagen(await this.imagenesService.obtener(this.imagenId)); }
        catch { this.mensajeImagen = 'No fue posible cargar la imagen actual.'; }
      }

      this.registroForm.patchValue({
        nombrechofer: registro.nombrechofer ?? '',
        apellidopat: registro.apellidopat ?? '',
        apellidomat: registro.apellidomat ?? '',
        numlicencia: registro.numlicencia ?? '',
        vigencialicencia: registro.vigencialicencia ? String(registro.vigencialicencia).slice(0, 10) : '',
        activo: Boolean(registro.activo)
      });
    } catch (error) {
      console.error('Error al cargar el chofer:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible cargar los datos del chofer. Revisa la conexión, el identificador y los permisos de lectura en Directus.',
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

    const registro: ChoferesGuardar = {
      nombrechofer: valores.nombrechofer.trim(),
      apellidopat: valores.apellidopat.trim(),
      apellidomat: valores.apellidomat.trim(),
      numlicencia: valores.numlicencia.trim().toUpperCase(),
      vigencialicencia: valores.vigencialicencia,
      activo: Boolean(valores.activo)
    };

    const ids = [...new Set(this.vehiculosFA.value.map(Number))] as number[];
    if (this.esEdicion) {
      const anteriores = new Set(this.enlacesVehiculos.map(enlace => enlace.vehiculoId));
      registro.vehiculos = {
        create: ids.filter(id => !anteriores.has(id)).map(id => ({ flotas_id: id })),
        delete: this.enlacesVehiculos.filter(enlace => !ids.includes(enlace.vehiculoId)).map(enlace => enlace.id)
      };
    } else {
      registro.vehiculos = ids.map(id => ({ flotas_id: id }));
    }

    try {
      if (this.archivoImagen) {
        this.imagenId = await this.imagenesService.subir(this.archivoImagen);
        this.archivoImagen = null;
      }
      if (this.imagenId) registro.imagen = this.imagenId;

      if (this.esEdicion && this.id !== undefined) {
        await firstValueFrom(this.choferesService.actualizar(this.id, registro));
      } else {
        await firstValueFrom(this.choferesService.crear(registro));
      }

      const alerta = await this.alertController.create({
        header: this.esEdicion ? 'Chofer actualizado' : 'Chofer guardado',
        message: this.esEdicion
          ? 'El chofer fue actualizado correctamente.'
          : 'El chofer fue registrado correctamente.',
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
          ? 'Error al actualizar el chofer:'
          : 'Error al guardar el chofer:',
        error
      );

      const alerta = await this.alertController.create({
        header: 'Error',
        message: this.esEdicion
          ? 'No fue posible actualizar el chofer. Revisa los datos, la conexión y los permisos de actualización en Directus.'
          : 'No fue posible guardar el chofer. Revisa los datos, la conexión y los permisos de creación en Directus.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    } finally {
      this.guardando = false;
    }
  }
}
